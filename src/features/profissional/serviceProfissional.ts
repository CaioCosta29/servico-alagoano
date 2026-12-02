import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';

import { listarBairros, listarCategorias } from '@/features/catalogo/serviceCatalogo';
import { db, exigirResposta, registrarErro } from '@/lib/firebase';
import type { Bairro, Categoria, CriteriosAvaliacao, Profissional } from '@/types';

/**
 * Como o profissional está guardado no Firestore. Não tem telefone nem
 * WhatsApp: contato só é liberado depois do aceite (RN-03), e um campo
 * legível por qualquer usuário autenticado não pode guardá-lo.
 */
type ProfissionalDoc = {
  nome: string;
  verificado: boolean;
  /** Mesmos slugs de `categorias`, achatados para o array-contains. */
  categoriaIds: string[];
  categorias: { categoriaId: string; preco: number; descricao: string }[];
  /** Slugs de bairro. */
  bairrosAtendidos: string[];
  mediaAvaliacoes: number | null;
  totalAvaliacoes: number;
  criterios: CriteriosAvaliacao | null;
  indicacoes: number;
};

/** Primeira letra do primeiro e do último nome: "Maria das Graças" → "MG". */
function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const primeira = partes[0]?.[0] ?? '';
  const ultima = partes.length > 1 ? (partes[partes.length - 1][0] ?? '') : '';

  return (primeira + ultima).toUpperCase();
}

function paraProfissional(
  id: string,
  dados: ProfissionalDoc,
  categoriasPorSlug: Map<string, Categoria>,
  bairrosPorSlug: Map<string, Bairro>,
): Profissional {
  return {
    id,
    nome: dados.nome,
    iniciais: iniciais(dados.nome),
    verificado: dados.verificado,
    categorias: (dados.categorias ?? []).map((item) => ({
      slug: item.categoriaId,
      nome: categoriasPorSlug.get(item.categoriaId)?.nome ?? item.categoriaId,
      precoBase: item.preco,
      descricao: item.descricao,
    })),
    bairrosAtendidos: (dados.bairrosAtendidos ?? []).flatMap((slug) => {
      const bairro = bairrosPorSlug.get(slug);
      return bairro ? [bairro.nome] : [];
    }),
    mediaAvaliacoes: dados.mediaAvaliacoes ?? null,
    totalAvaliacoes: dados.totalAvaliacoes ?? 0,
    criterios: dados.criterios ?? null,
    indicacoes: dados.indicacoes ?? 0,
  };
}

async function carregarCatalogo() {
  const [categorias, bairros] = await Promise.all([listarCategorias(), listarBairros()]);

  return {
    categoriasPorSlug: new Map(categorias.map((categoria) => [categoria.slug, categoria])),
    bairrosPorSlug: new Map(bairros.map((bairro) => [bairro.slug, bairro])),
  };
}

/**
 * RF-13. A categoria é filtrada no servidor, com array-contains; o
 * bairro, no cliente — o Firestore não combina dois array-contains na
 * mesma consulta.
 */
export async function buscarProfissionais(
  categoriaSlug: string,
  bairroNome: string,
): Promise<Profissional[]> {
  try {
    const consulta = query(
      collection(db, 'profissionais'),
      where('categoriaIds', 'array-contains', categoriaSlug),
    );

    const [snapshot, { categoriasPorSlug, bairrosPorSlug }] = await Promise.all([
      getDocs(consulta),
      carregarCatalogo(),
    ]);

    exigirResposta(snapshot);

    return snapshot.docs
      .map((documento) =>
        paraProfissional(
          documento.id,
          documento.data() as ProfissionalDoc,
          categoriasPorSlug,
          bairrosPorSlug,
        ),
      )
      .filter((profissional) => profissional.bairrosAtendidos.includes(bairroNome));
  } catch (erro) {
    registrarErro('serviceProfissional', erro);
    throw erro;
  }
}

/** RF-17. `undefined` quando o profissional não existe. */
export async function acharProfissional(id: string): Promise<Profissional | undefined> {
  try {
    const [documento, { categoriasPorSlug, bairrosPorSlug }] = await Promise.all([
      getDoc(doc(db, 'profissionais', id)),
      carregarCatalogo(),
    ]);

    exigirResposta(documento);

    if (!documento.exists()) return undefined;

    return paraProfissional(
      documento.id,
      documento.data() as ProfissionalDoc,
      categoriasPorSlug,
      bairrosPorSlug,
    );
  } catch (erro) {
    registrarErro('serviceProfissional', erro);
    throw erro;
  }
}
