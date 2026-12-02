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

export type Profissional = {
  id: string;
  nome: string;
  iniciais: string;
  verificado: boolean;
  categorias: CategoriaAtendida[];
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

export type StatusSolicitacao = 'AGUARDANDO' | 'ACEITA' | 'RECUSADA' | 'CANCELADA';

export type StatusEfetivo = StatusSolicitacao | 'EXPIRADA';

export type Solicitacao = {
  id: string;
  clienteId: string;
  profissionalId: string;
  profissionalNome: string;
  categoriaId: string;
  categoriaNome: string;
  descricao: string;
  urgencia: NivelUrgencia;
  dataPreferida: string;
  periodo: Periodo;
  status: StatusSolicitacao;
  criadaEm: Date;
  expiraEm: Date;
  contatoProfissional: string | null;
};
