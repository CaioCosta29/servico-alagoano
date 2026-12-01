export type LocalExecucao = 'NO_CLIENTE' | 'NO_PROFISSIONAL';

export type Categoria = {
  id: string;
  nome: string;
  slug: string;
  localExecucao: LocalExecucao;
  icone: string;
};

export type Bairro = {
  id: string;
  nome: string;
  slug: string;
};

export type NivelUrgencia = 'SEM_PRESSA' | 'ESTA_SEMANA' | 'AGORA';

export type Periodo = 'MANHA' | 'TARDE' | 'NOITE';

export type CategoriaAtendida = {
  slug: string;
  nome: string;
  precoBase: number;
  descricao: string;
};

export type CriteriosAvaliacao = {
  pontualidade: number;
  qualidade: number;
  comunicacao: number;
};

/**
 * Profissional como a tela o consome. Os nomes de categoria e bairro já
 * vêm resolvidos pelo service. Contato (telefone, WhatsApp) não existe
 * aqui de propósito: só é liberado depois do aceite (RN-03).
 */
export type Profissional = {
  id: string;
  nome: string;
  iniciais: string;
  verificado: boolean;
  categorias: CategoriaAtendida[];
  /** Nomes dos bairros que ele ATENDE. Nunca o endereço dele (RNF-06). */
  bairrosAtendidos: string[];
  mediaAvaliacoes: number | null;
  totalAvaliacoes: number;
  criterios: CriteriosAvaliacao | null;
  indicacoes: number;
};

export type Usuario = {
  nome: string;
  email: string;
  iniciais: string;
};

export type StatusSolicitacao = 'AGUARDANDO' | 'ACEITA' | 'RECUSADA' | 'EXPIRADA';

export type Solicitacao = {
  id: string;
  profissionalId: string;
  profissionalNome: string;
  profissionalIniciais: string;
  categoriaNome: string;
  descricao: string;
  urgencia: NivelUrgencia;
  dataPreferida: string;
  periodo: Periodo;
  criadaEm: string;
  status: StatusSolicitacao;
  motivoRecusa?: string;
  /** Preenchidos apenas quando o status é ACEITA (RN-03). */
  telefoneContato?: string;
  dataConfirmada?: string;
};
