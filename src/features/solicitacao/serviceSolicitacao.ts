import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocsFromServer,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
  type DocumentSnapshot,
} from 'firebase/firestore';

import { listarCategorias } from '@/features/catalogo/serviceCatalogo';
import {
  calcularExpiracao,
  contatoVisivel,
  podeCancelar,
  podeExcluir,
} from '@/features/solicitacao/dominio';
import type { SolicitacaoSchema } from '@/features/solicitacao/schema';
import { auth, db, registrarErro } from '@/lib/firebase';
import type { Profissional, Solicitacao } from '@/types';

const COLECAO = 'solicitacoes';

/** Quanto esperar o servidor antes de desistir de uma leitura. */
const ESPERA_MAXIMA_MS = 10_000;

function uidAtual(): string {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sem usuário autenticado.');

  return uid;
}

/** As categorias só dão o nome de exibição; sem elas, vale o id. */
async function nomesDeCategoria(): Promise<Map<string, string>> {
  const categorias = await listarCategorias().catch(() => []);

  return new Map(categorias.map((categoria) => [categoria.slug, categoria.nome]));
}

function paraSolicitacao(documento: DocumentSnapshot, nomes: Map<string, string>): Solicitacao {
  // 'estimate': logo após criar, o serverTimestamp ainda não voltou.
  const dados = documento.data({ serverTimestamps: 'estimate' })!;
  const status = dados.status as Solicitacao['status'];

  return {
    id: documento.id,
    clienteId: dados.clienteId,
    profissionalId: dados.profissionalId,
    profissionalNome: dados.profissionalNome,
    categoriaId: dados.categoriaId,
    categoriaNome: nomes.get(dados.categoriaId) ?? dados.categoriaId,
    descricao: dados.descricao,
    urgencia: dados.urgencia,
    dataPreferida: dados.dataPreferida,
    periodo: dados.periodo,
    status,
    criadaEm: (dados.criadaEm as Timestamp).toDate(),
    expiraEm: (dados.expiraEm as Timestamp).toDate(),
    contatoProfissional: contatoVisivel({ status }) ? dados.contatoProfissional : null,
  };
}

/**
 * Liga um listener ao vivo. Cache vazio significa "ainda não sei", então
 * não é entregue à tela; se o servidor não responder a tempo, é erro.
 */
function observar<T>(
  assinar: (
    nomes: Map<string, string>,
    entregar: (valor: T) => void,
    falhar: (erro: unknown) => void,
  ) => () => void,
  aoMudar: (valor: T) => void,
  aoFalhar: () => void,
): () => void {
  let cancelado = false;
  let cancelar = () => {};

  const falhar = (erro: unknown) => {
    clearTimeout(limite);
    if (cancelado) return;
    registrarErro('serviceSolicitacao', erro);
    aoFalhar();
  };

  const limite = setTimeout(
    () => falhar(Object.assign(new Error('Sem resposta do servidor.'), { code: 'sem-resposta' })),
    ESPERA_MAXIMA_MS,
  );

  nomesDeCategoria()
    .then((nomes) => {
      if (cancelado) return;

      cancelar = assinar(
        nomes,
        (valor) => {
          clearTimeout(limite);
          aoMudar(valor);
        },
        falhar,
      );
    })
    .catch(falhar);

  return () => {
    cancelado = true;
    clearTimeout(limite);
    cancelar();
  };
}

/** Solicitações do usuário atual, mais recentes primeiro, ao vivo. */
export function observarSolicitacoes(
  aoMudar: (itens: Solicitacao[]) => void,
  aoFalhar: () => void,
): () => void {
  return observar<Solicitacao[]>(
    (nomes, entregar, falhar) =>
      onSnapshot(
        query(
          collection(db, COLECAO),
          where('clienteId', '==', uidAtual()),
          orderBy('criadaEm', 'desc'),
        ),
        { includeMetadataChanges: true },
        (snapshot) => {
          if (snapshot.metadata.fromCache && snapshot.empty) return;
          entregar(snapshot.docs.map((documento) => paraSolicitacao(documento, nomes)));
        },
        falhar,
      ),
    aoMudar,
    aoFalhar,
  );
}

/** Uma solicitação, ao vivo. `null` quando não existe ou não é sua. */
export function observarSolicitacao(
  id: string,
  aoMudar: (solicitacao: Solicitacao | null) => void,
  aoFalhar: () => void,
): () => void {
  return observar<Solicitacao | null>(
    (nomes, entregar, falhar) =>
      onSnapshot(
        doc(db, COLECAO, id),
        { includeMetadataChanges: true },
        (documento) => {
          if (documento.metadata.fromCache && !documento.exists()) return;
          entregar(documento.exists() ? paraSolicitacao(documento, nomes) : null);
        },
        (erro) => {
          // A regra de leitura olha o clienteId do documento: id
          // inexistente também chega como permission-denied.
          if (erro.code === 'permission-denied') entregar(null);
          else falhar(erro);
        },
      ),
    aoMudar,
    aoFalhar,
  );
}

/** RF-18. Nasce AGUARDANDO e sem contato: o firestore.rules exige. */
export async function criarSolicitacao(
  profissional: Profissional,
  dados: SolicitacaoSchema,
): Promise<void> {
  try {
    await addDoc(collection(db, COLECAO), {
      clienteId: uidAtual(),
      profissionalId: profissional.id,
      profissionalNome: profissional.nome,
      categoriaId: dados.categoriaSlug,
      descricao: dados.descricao,
      urgencia: dados.urgencia,
      dataPreferida: dados.dataPreferida,
      periodo: dados.periodo,
      status: 'AGUARDANDO',
      criadaEm: serverTimestamp(),
      // O Firestore não soma sobre serverTimestamp: vem do relógio do aparelho.
      expiraEm: Timestamp.fromDate(calcularExpiracao(new Date())),
      contatoProfissional: null,
    });
  } catch (erro) {
    registrarErro('serviceSolicitacao', erro);
    throw erro;
  }
}

export async function cancelarSolicitacao(solicitacao: Solicitacao): Promise<void> {
  if (!podeCancelar(solicitacao, new Date())) {
    throw new Error('Esta solicitação não pode mais ser cancelada.');
  }

  try {
    await updateDoc(doc(db, COLECAO, solicitacao.id), { status: 'CANCELADA' });
  } catch (erro) {
    registrarErro('serviceSolicitacao', erro);
    throw erro;
  }
}

export async function excluirSolicitacao(solicitacao: Solicitacao): Promise<void> {
  if (!podeExcluir(solicitacao, new Date())) {
    throw new Error('Esta solicitação não pode ser excluída.');
  }

  try {
    await deleteDoc(doc(db, COLECAO, solicitacao.id));
  } catch (erro) {
    registrarErro('serviceSolicitacao', erro);
    throw erro;
  }
}

/** Limite de escritas de uma transação do Firestore. */
const ESCRITAS_POR_TRANSACAO = 500;

/**
 * Para a exclusão de conta: apaga TODAS, em qualquer status, sem passar
 * por podeExcluir. Lê do servidor, porque o cache pode estar incompleto.
 */
export async function excluirTodasDoUsuario(uid: string): Promise<void> {
  const { docs } = await getDocsFromServer(
    query(collection(db, COLECAO), where('clienteId', '==', uid)),
  );

  for (let inicio = 0; inicio < docs.length; inicio += ESCRITAS_POR_TRANSACAO) {
    const lote = docs.slice(inicio, inicio + ESCRITAS_POR_TRANSACAO);

    await runTransaction(db, async (transacao) => {
      lote.forEach((documento) => transacao.delete(documento.ref));
    });
  }
}
