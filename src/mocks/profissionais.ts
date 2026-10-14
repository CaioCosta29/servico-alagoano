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
