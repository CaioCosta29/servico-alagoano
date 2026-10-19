import type { Solicitacao } from '@/types';

export const solicitacoes: Solicitacao[] = [
  {
    id: '1',
    profissionalId: '1',
    profissionalNome: 'Rogério Santos',
    profissionalIniciais: 'RS',
    categoriaNome: 'Eletricista',
    descricao:
      'O chuveiro do banheiro da suíte parou de esquentar depois de um apagão. O disjuntor não desarma.',
    urgencia: 'ESTA_SEMANA',
    dataPreferida: '16/10/2026',
    periodo: 'TARDE',
    criadaEm: '12/10/2026',
    status: 'AGUARDANDO',
  },
  {
    id: '2',
    profissionalId: '8',
    profissionalNome: 'Maria das Graças',
    profissionalIniciais: 'MG',
    categoriaNome: 'Diarista',
    descricao:
      'Faxina completa em apartamento de dois quartos, incluindo limpeza de janelas e geladeira.',
    urgencia: 'SEM_PRESSA',
    dataPreferida: '14/10/2026',
    periodo: 'MANHA',
    criadaEm: '09/10/2026',
    status: 'ACEITA',
    telefoneContato: '(82) 99210-8877',
    dataConfirmada: '14/10/2026, pela manhã',
  },
  {
    id: '3',
    profissionalId: '4',
    profissionalNome: 'Jailson Barros',
    profissionalIniciais: 'JB',
    categoriaNome: 'Eletricista',
    descricao: 'Instalação de dois pontos de ar-condicionado split na sala e no quarto.',
    urgencia: 'AGORA',
    dataPreferida: '04/10/2026',
    periodo: 'MANHA',
    criadaEm: '03/10/2026',
    status: 'RECUSADA',
    motivoRecusa: 'Agenda cheia na data pedida.',
  },
  {
    id: '4',
    profissionalId: '12',
    profissionalNome: 'Severino Gomes',
    profissionalIniciais: 'SG',
    categoriaNome: 'Encanador',
    descricao: 'Vazamento embaixo da pia da cozinha, pingando desde ontem.',
    urgencia: 'ESTA_SEMANA',
    dataPreferida: '23/09/2026',
    periodo: 'NOITE',
    criadaEm: '21/09/2026',
    status: 'EXPIRADA',
  },
];

/** Atraso artificial para o estado de carregamento ficar visível. */
const ATRASO_MS = 600;

export function listarSolicitacoes(): Promise<Solicitacao[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...solicitacoes]), ATRASO_MS);
  });
}

export function buscarSolicitacao(id: string): Promise<Solicitacao | undefined> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(solicitacoes.find((item) => item.id === id)), ATRASO_MS);
  });
}
