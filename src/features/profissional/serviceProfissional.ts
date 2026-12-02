import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';

import { iniciais } from '@/features/profissional/dominio';
import { listarBairros, listarCategorias } from '@/features/catalogo/serviceCatalogo';
import { db, exigirResposta, registrarErro } from '@/lib/firebase';
import type { Bairro, Categoria, CriteriosAvaliacao, Profissional } from '@/types';

type ProfissionalDoc = {
  nome: string;
  verificado: boolean;
  categoriaIds: string[];
  categorias: { categoriaId: string; preco: number; descricao: string }[];
  bairrosAtendidos: string[];
  mediaAvaliacoes: number | null;
  totalAvaliacoes: number;
  criterios: CriteriosAvaliacao | null;
  indicacoes: number;
};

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
