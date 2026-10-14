import type { Profissional } from '@/types';

export const profissionais: Profissional[] = [
  // Eletricista — Ponta Verde é o bairro padrão da busca
  {
    id: '1',
    nome: 'Rogério Santos',
    iniciais: 'RS',
    categoriaSlug: 'eletricista',
    categoriaNome: 'Eletricista',
    bairroNome: 'Ponta Verde',
    verificado: true,
    precoBase: 90,
    avaliacao: { media: 4.7, total: 23 },
  },
  {
    id: '2',
    nome: 'Edvaldo Ramos',
    iniciais: 'ER',
    categoriaSlug: 'eletricista',
    categoriaNome: 'Eletricista',
    bairroNome: 'Ponta Verde',
    verificado: true,
    precoBase: 110,
    avaliacao: { media: 4.9, total: 41 },
  },
  {
    id: '3',
    nome: 'Simone Tavares',
    iniciais: 'ST',
    categoriaSlug: 'eletricista',
    categoriaNome: 'Eletricista',
    bairroNome: 'Ponta Verde',
    verificado: true,
    precoBase: 85,
    avaliacao: { media: 4.4, total: 12 },
  },
  {
    id: '4',
    nome: 'Jailson Barros',
    iniciais: 'JB',
    categoriaSlug: 'eletricista',
    categoriaNome: 'Eletricista',
    bairroNome: 'Jatiúca',
    verificado: true,
    precoBase: 75,
    avaliacao: { media: 4.5, total: 18, criterioFraco: 'Pontualidade abaixo da média' },
  },
  {
    id: '5',
    nome: 'Wellington Alves',
    iniciais: 'WA',
    categoriaSlug: 'eletricista',
    categoriaNome: 'Eletricista',
    bairroNome: 'Jatiúca',
    verificado: true,
    precoBase: 70,
    indicacoes: 2,
  },
  {
    id: '6',
    nome: 'Marcos Cavalcante',
    iniciais: 'MC',
    categoriaSlug: 'eletricista',
    categoriaNome: 'Eletricista',
    bairroNome: 'Pajuçara',
    verificado: false,
    precoBase: 60,
    indicacoes: 3,
  },
  {
    id: '7',
    nome: 'Cícero Monteiro',
    iniciais: 'CM',
    categoriaSlug: 'eletricista',
    categoriaNome: 'Eletricista',
    bairroNome: 'Farol',
    verificado: true,
    precoBase: 65,
    avaliacao: { media: 4.2, total: 9, criterioFraco: 'Comunicação abaixo da média' },
  },

  // Diarista
  {
    id: '8',
    nome: 'Maria das Graças',
    iniciais: 'MG',
    categoriaSlug: 'diarista',
    categoriaNome: 'Diarista',
    bairroNome: 'Ponta Verde',
    verificado: true,
    precoBase: 150,
    avaliacao: { media: 4.8, total: 31 },
  },
  {
    id: '9',
    nome: 'Luciana Ferreira',
    iniciais: 'LF',
    categoriaSlug: 'diarista',
    categoriaNome: 'Diarista',
    bairroNome: 'Ponta Verde',
    verificado: true,
    precoBase: 130,
    avaliacao: { media: 4.6, total: 15 },
  },
  {
    id: '10',
    nome: 'Josefa Lima',
    iniciais: 'JL',
    categoriaSlug: 'diarista',
    categoriaNome: 'Diarista',
    bairroNome: 'Jatiúca',
    verificado: true,
    precoBase: 140,
    indicacoes: 5,
  },
  {
    id: '11',
    nome: 'Antônia Silva',
    iniciais: 'AS',
    categoriaSlug: 'diarista',
    categoriaNome: 'Diarista',
    bairroNome: 'Cruz das Almas',
    verificado: false,
    precoBase: 120,
    avaliacao: { media: 4.3, total: 7 },
  },

  // Encanador
  {
    id: '12',
    nome: 'Severino Gomes',
    iniciais: 'SG',
    categoriaSlug: 'encanador',
    categoriaNome: 'Encanador',
    bairroNome: 'Ponta Verde',
    verificado: true,
    precoBase: 100,
    avaliacao: { media: 4.5, total: 19 },
  },
  {
    id: '13',
    nome: 'Paulo Henrique',
    iniciais: 'PH',
    categoriaSlug: 'encanador',
    categoriaNome: 'Encanador',
    bairroNome: 'Pajuçara',
    verificado: true,
    precoBase: 95,
    avaliacao: { media: 4.1, total: 6, criterioFraco: 'Pontualidade abaixo da média' },
  },

  // Pintor
  {
    id: '14',
    nome: 'Djalma Costa',
    iniciais: 'DC',
    categoriaSlug: 'pintor',
    categoriaNome: 'Pintor',
    bairroNome: 'Ponta Verde',
    verificado: true,
    precoBase: 80,
    avaliacao: { media: 4.6, total: 22 },
  },
];

/** Atraso artificial para os estados de carregamento ficarem visíveis. */
const ATRASO_MS = 600;

/**
 * Vire para `true` para exercitar o estado de erro de tela da busca.
 * Existe porque o mock nunca falha sozinho, e a rubrica pede o estado.
 */
export const SIMULAR_FALHA = false;

export function buscarProfissionais(
  categoriaSlug: string,
  bairroNome: string,
): Promise<Profissional[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULAR_FALHA) {
        reject(new Error('Não foi possível carregar os profissionais.'));
        return;
      }

      resolve(
        profissionais.filter(
          (item) => item.categoriaSlug === categoriaSlug && item.bairroNome === bairroNome,
        ),
      );
    }, ATRASO_MS);
  });
}
