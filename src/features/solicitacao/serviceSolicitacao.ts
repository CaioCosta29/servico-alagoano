import type { SolicitacaoSchema } from '@/features/solicitacao/schema';
import type { Profissional, Solicitacao } from '@/types';

/**
 * As solicitações ainda NÃO estão no Firestore: vivem em memória, aqui
 * dentro, e somem ao reiniciar o app. As telas só conhecem as funções
 * exportadas, então a migração troca o corpo deste arquivo e mais nada.
 *
 * O telefoneContato da solicitação aceita é o único contato que existe
 * no app, e só aparece no status ACEITA (RN-03).
 */

/** Atraso artificial para os estados de carregamento ficarem visíveis. */
const ATRASO_MS = 600;

const solicitacoes: Solicitacao[] = [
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

function hoje(): string {
  const agora = new Date();
  const dia = String(agora.getDate()).padStart(2, '0');
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  return `${dia}/${mes}/${agora.getFullYear()}`;
}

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

export function criarSolicitacao(
  profissional: Profissional,
  dados: SolicitacaoSchema,
): Promise<Solicitacao> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const categoria = profissional.categorias.find(
        (item) => item.slug === dados.categoriaSlug,
      );

      const nova: Solicitacao = {
        id: String(Date.now()),
        profissionalId: profissional.id,
        profissionalNome: profissional.nome,
        profissionalIniciais: profissional.iniciais,
        categoriaNome: categoria?.nome ?? '',
        descricao: dados.descricao,
        urgencia: dados.urgencia,
        dataPreferida: dados.dataPreferida,
        periodo: dados.periodo,
        criadaEm: hoje(),
        status: 'AGUARDANDO',
      };

      solicitacoes.unshift(nova);
      resolve(nova);
    }, ATRASO_MS);
  });
}
