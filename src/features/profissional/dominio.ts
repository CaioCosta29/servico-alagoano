import type { CategoriaAtendida, CriteriosAvaliacao, Profissional } from '@/types';

/**
 * Regras de negócio do profissional, como funções puras.
 * Não importa firebase nem React: roda igual em qualquer lugar e se
 * testa só com dados.
 */

/** RN-13: a média só é exibida a partir de 3 avaliações recebidas. */
export const MINIMO_AVALIACOES = 3;

/** RN-14: critério 1 ponto ou mais abaixo da média do profissional. */
const DIFERENCA_CRITERIO_FRACO = 1;

/**
 * Tolerância de ponto flutuante: 4,6 - 3,6 dá 0,9999999999999996, e
 * sem isso um critério exatamente 1 ponto abaixo escaparia da regra.
 */
const TOLERANCIA = 1e-9;

type Reputacao = Pick<
  Profissional,
  'mediaAvaliacoes' | 'totalAvaliacoes' | 'criterios' | 'indicacoes'
>;

export type ReputacaoExibida =
  | { tipo: 'media'; media: number; total: number }
  | { tipo: 'indicacoes'; indicacoes: number };

/**
 * RN-13 e RN-10. Com 3 ou mais avaliações, exibe a média. Abaixo disso,
 * exibe as indicações no lugar: uma única avaliação irritada não pode
 * derrubar um profissional novo.
 */
export function reputacaoExibida(profissional: Reputacao): ReputacaoExibida {
  const { mediaAvaliacoes, totalAvaliacoes, indicacoes } = profissional;

  if (mediaAvaliacoes !== null && totalAvaliacoes >= MINIMO_AVALIACOES) {
    return { tipo: 'media', media: mediaAvaliacoes, total: totalAvaliacoes };
  }

  return { tipo: 'indicacoes', indicacoes };
}

/** Critérios de avaliação do cliente sobre o profissional (§5.1). */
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

/**
 * RN-14. Devolve o critério que destoa para baixo da média do próprio
 * profissional, ou null. Se mais de um destoar, devolve o pior.
 *
 * Só se aplica quando a média é exibida: sem ela não há referência
 * para comparar (RN-13).
 */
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

/** A categoria, entre as que ele atende, pelo slug. */
export function categoriaDoProfissional(
  profissional: Pick<Profissional, 'categorias'>,
  slug: string,
): CategoriaAtendida | undefined {
  return profissional.categorias.find((categoria) => categoria.slug === slug);
}

/** Primeira letra do primeiro e do último nome: "Maria das Graças" → "MG". */
export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';

  return ((partes[0]?.[0] ?? '') + ultima).toUpperCase();
}
