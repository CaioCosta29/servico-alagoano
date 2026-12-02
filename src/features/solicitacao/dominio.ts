import type { Solicitacao, StatusEfetivo } from '@/types';

/** Prazo de resposta antes de a solicitação expirar. */
export const HORAS_ATE_EXPIRAR = 48;

export function calcularExpiracao(criadaEm: Date): Date {
  return new Date(criadaEm.getTime() + HORAS_ATE_EXPIRAR * 60 * 60 * 1000);
}

/** RN-06: calculado na leitura, nenhum job. */
export function statusEfetivo(
  solicitacao: Pick<Solicitacao, 'status' | 'expiraEm'>,
  agora: Date,
): StatusEfetivo {
  const venceu = solicitacao.expiraEm.getTime() < agora.getTime();

  return solicitacao.status === 'AGUARDANDO' && venceu ? 'EXPIRADA' : solicitacao.status;
}

export function podeCancelar(
  solicitacao: Pick<Solicitacao, 'status' | 'expiraEm'>,
  agora: Date,
): boolean {
  return statusEfetivo(solicitacao, agora) === 'AGUARDANDO';
}

export function podeExcluir(
  solicitacao: Pick<Solicitacao, 'status' | 'expiraEm'>,
  agora: Date,
): boolean {
  const status = statusEfetivo(solicitacao, agora);

  return status === 'CANCELADA' || status === 'RECUSADA' || status === 'EXPIRADA';
}

/** RN-03: contato só depois do aceite. */
export function contatoVisivel(solicitacao: Pick<Solicitacao, 'status'>): boolean {
  return solicitacao.status === 'ACEITA';
}

export function formatarData(data: Date): string {
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');

  return `${dia}/${mes}/${data.getFullYear()}`;
}
