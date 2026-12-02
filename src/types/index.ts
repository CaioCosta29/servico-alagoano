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

/** Os valores gravados no Firestore. */
export type StatusSolicitacao = 'AGUARDANDO' | 'ACEITA' | 'RECUSADA' | 'CANCELADA';

/** EXPIRADA nunca é gravada: é calculada na leitura (RN-06). */
export type StatusEfetivo = StatusSolicitacao | 'EXPIRADA';

export type Solicitacao = {
  id: string;
  clienteId: string;
  profissionalId: string;
  profissionalNome: string;
  categoriaId: string;
  /** Resolvido pelo service a partir do categoriaId. */
  categoriaNome: string;
  descricao: string;
  urgencia: NivelUrgencia;
  dataPreferida: string;
  periodo: Periodo;
  status: StatusSolicitacao;
  criadaEm: Date;
  expiraEm: Date;
  /** Telefone. Preenchido apenas quando ACEITA (RN-03). */
  contatoProfissional: string | null;
};
