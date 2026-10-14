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
  bairroNome: string;
  verificado: boolean;
  precoBase: number;
  avaliacao?: Avaliacao;
  indicacoes?: number;
};
