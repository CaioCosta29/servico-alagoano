import type { Profissional } from '@/types';

export const profissionais: Profissional[] = [
  {
    id: '1',
    nome: 'Rogério Santos',
    iniciais: 'RS',
    categoriaSlug: 'eletricista',
    bairroNome: 'Ponta Verde',
    verificado: true,
    precoBase: 90,
    avaliacao: { media: 4.7, total: 23 },
  },
  {
    id: '2',
    nome: 'Jailson Barros',
    iniciais: 'JB',
    categoriaSlug: 'eletricista',
    bairroNome: 'Jatiúca',
    verificado: true,
    precoBase: 75,
    avaliacao: { media: 4.5, total: 18, criterioFraco: 'Pontualidade abaixo da média' },
  },
  {
    id: '3',
    nome: 'Marcos Cavalcante',
    iniciais: 'MC',
    categoriaSlug: 'eletricista',
    bairroNome: 'Pajuçara',
    verificado: false,
    precoBase: 60,
    indicacoes: 3,
  },
];

/** Atraso artificial para os estados de carregamento ficarem visíveis. */
const ATRASO_MS = 600;

/**
 * Vire para `true` para exercitar o estado de erro de tela da busca.
 * Existe porque o mock nunca falha sozinho, e a rubrica pede o estado.
 */
export const SIMULAR_FALHA = false;

export function buscarProfissionais(bairroNome: string): Promise<Profissional[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULAR_FALHA) {
        reject(new Error('Não foi possível carregar os profissionais.'));
        return;
      }

      resolve(profissionais.filter((item) => item.bairroNome === bairroNome));
    }, ATRASO_MS);
  });
}
