import { collection, getDocs } from 'firebase/firestore';

import { db, exigirResposta, registrarErro } from '@/lib/firebase';
import type { Bairro, Categoria, LocalExecucao } from '@/types';

type CategoriaDoc = { nome: string; icone: string; localExecucao: LocalExecucao };
type BairroDoc = { nome: string; cidade: string };

function comCache<T>(buscar: () => Promise<T>): () => Promise<T> {
  let cache: Promise<T> | null = null;

  return () => {
    if (cache === null) {
      cache = buscar().catch((erro) => {
        registrarErro('serviceCatalogo', erro);
        cache = null;
        throw erro;
      });
    }

    return cache;
  };
}

const emOrdemAlfabetica = (a: { nome: string }, b: { nome: string }) =>
  a.nome.localeCompare(b.nome, 'pt-BR');

export const listarCategorias = comCache(async (): Promise<Categoria[]> => {
  const snapshot = await getDocs(collection(db, 'categorias'));
  exigirResposta(snapshot);

  return snapshot.docs
    .map((documento) => {
      const dados = documento.data() as CategoriaDoc;

      return {
        id: documento.id,
        slug: documento.id,
        nome: dados.nome,
        icone: dados.icone,
        localExecucao: dados.localExecucao,
      };
    })
    .sort(emOrdemAlfabetica);
});

export const listarBairros = comCache(async (): Promise<Bairro[]> => {
  const snapshot = await getDocs(collection(db, 'bairros'));
  exigirResposta(snapshot);

  return snapshot.docs
    .map((documento) => {
      const dados = documento.data() as BairroDoc;

      return { id: documento.id, slug: documento.id, nome: dados.nome };
    })
    .sort(emOrdemAlfabetica);
});

export async function acharCategoria(slug: string): Promise<Categoria | undefined> {
  const categorias = await listarCategorias();

  return categorias.find((categoria) => categoria.slug === slug);
}
