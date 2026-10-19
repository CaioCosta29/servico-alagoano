import { z } from 'zod';

export const periodos = ['MANHA', 'TARDE', 'NOITE'] as const;
export const urgencias = ['SEM_PRESSA', 'ESTA_SEMANA', 'AGORA'] as const;

export const DESCRICAO_MINIMA = 20;

/**
 * A regex garante só o formato: 32/13/2026 e 31/02/2026 passariam.
 * Aqui conferimos que o dia realmente existe no mês e no ano.
 */
function dataExiste(valor: string): boolean {
  const [dia, mes, ano] = valor.split('/').map(Number);
  const data = new Date(ano, mes - 1, dia);

  return (
    data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia
  );
}

export const solicitacaoSchema = z.object({
  categoriaSlug: z.string().min(1, { message: 'Escolha a categoria' }),
  descricao: z
    .string()
    .min(DESCRICAO_MINIMA, {
      message: `Descreva com pelo menos ${DESCRICAO_MINIMA} caracteres`,
    }),
  urgencia: z.enum(urgencias),
  dataPreferida: z
    .string()
    .regex(/^\d{2}\/\d{2}\/\d{4}$/, { message: 'Use o formato DD/MM/AAAA' })
    .refine(dataExiste, { message: 'Essa data não existe no calendário' }),
  periodo: z.enum(periodos),
});

export type SolicitacaoSchema = z.infer<typeof solicitacaoSchema>;
