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

export type Avaliacao = {
  media: number;
  total: number;
  criterioFraco?: string;
};

export type Profissional = {
  id: string;
  nome: string;
  iniciais: string;
  categoriaSlug: string;
  categoriaNome: string;
  bairroNome: string;
  verificado: boolean;
  precoBase: number;
  avaliacao?: Avaliacao;
  indicacoes?: number;
};

export type Usuario = {
  nome: string;
  email: string;
  iniciais: string;
};

export type StatusSolicitacao = 'AGUARDANDO' | 'ACEITA' | 'RECUSADA' | 'EXPIRADA';

export type Solicitacao = {
  id: string;
  profissionalNome: string;
  categoriaNome: string;
  data: string;
  status: StatusSolicitacao;
};
