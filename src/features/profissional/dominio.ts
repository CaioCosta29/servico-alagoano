import type { CategoriaAtendida, CriteriosAvaliacao, Profissional } from '@/types';

export const MINIMO_AVALIACOES = 3;

const DIFERENCA_CRITERIO_FRACO = 1;

const TOLERANCIA = 1e-9;

type Reputacao = Pick<
  Profissional,
  'mediaAvaliacoes' | 'totalAvaliacoes' | 'criterios' | 'indicacoes'
>;

export type ReputacaoExibida =
  | { tipo: 'media'; media: number; total: number }
  | { tipo: 'indicacoes'; indicacoes: number };

export function reputacaoExibida(profissional: Reputacao): ReputacaoExibida {
  const { mediaAvaliacoes, totalAvaliacoes, indicacoes } = profissional;

  if (mediaAvaliacoes !== null && totalAvaliacoes >= MINIMO_AVALIACOES) {
    return { tipo: 'media', media: mediaAvaliacoes, total: totalAvaliacoes };
  }

  return { tipo: 'indicacoes', indicacoes };
}

export const CRITERIOS: { chave: keyof CriteriosAvaliacao; rotulo: string }[] = [
  { chave: 'pontualidade', rotulo: 'Pontualidade' },
  { chave: 'qualidade', rotulo: 'Qualidade do serviço' },
  { chave: 'comunicacao', rotulo: 'Comunicação' },
];

export type CriterioFraco = {
  chave: keyof CriteriosAvaliacao;
  rotulo: string;
  nota: number;
};

export function criterioFraco(profissional: Reputacao): CriterioFraco | null {
  const { mediaAvaliacoes, totalAvaliacoes, criterios } = profissional;

  if (mediaAvaliacoes === null || criterios === null || totalAvaliacoes < MINIMO_AVALIACOES) {
    return null;
  }

  let pior: CriterioFraco | null = null;

  for (const { chave, rotulo } of CRITERIOS) {
    const nota = criterios[chave];
    const abaixo = mediaAvaliacoes - nota >= DIFERENCA_CRITERIO_FRACO - TOLERANCIA;

    if (abaixo && (pior === null || nota < pior.nota)) {
      pior = { chave, rotulo, nota };
    }
  }

  return pior;
}

export function categoriaDoProfissional(
  profissional: Pick<Profissional, 'categorias'>,
  slug: string,
): CategoriaAtendida | undefined {
  return profissional.categorias.find((categoria) => categoria.slug === slug);
}

export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';

  return ((partes[0]?.[0] ?? '') + ultima).toUpperCase();
}
