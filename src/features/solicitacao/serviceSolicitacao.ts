import { solicitacoes } from '@/mocks/solicitacoes';
import type { Profissional, Solicitacao } from '@/types';
import type { SolicitacaoSchema } from '@/features/solicitacao/schema';

/** Atraso artificial, para o botão exibir carregamento de verdade. */
const ATRASO_MS = 600;

function hoje(): string {
  const agora = new Date();
  const dia = String(agora.getDate()).padStart(2, '0');
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  return `${dia}/${mes}/${agora.getFullYear()}`;
}

/**
 * Mock de RF-18. Nasce sempre AGUARDANDO: quem aceita é o
 * profissional, e só o aceite libera contato (RN-03).
 */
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
