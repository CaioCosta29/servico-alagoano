import type { Solicitacao } from '@/types';

export const solicitacoes: Solicitacao[] = [
  {
    id: '1',
    profissionalNome: 'Rogério Santos',
    categoriaNome: 'Eletricista',
    data: '12 de outubro',
    status: 'AGUARDANDO',
  },
  {
    id: '2',
    profissionalNome: 'Marcos Cavalcante',
    categoriaNome: 'Eletricista',
    data: '09 de outubro',
    status: 'ACEITA',
  },
  {
    id: '3',
    profissionalNome: 'Jailson Barros',
    categoriaNome: 'Eletricista',
    data: '03 de outubro',
    status: 'RECUSADA',
  },
  {
    id: '4',
    profissionalNome: 'Rogério Santos',
    categoriaNome: 'Eletricista',
    data: '21 de setembro',
    status: 'EXPIRADA',
  },
];

/** Atraso artificial para o estado de carregamento ficar visível. */
const ATRASO_MS = 600;

export function listarSolicitacoes(): Promise<Solicitacao[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(solicitacoes), ATRASO_MS);
  });
}
