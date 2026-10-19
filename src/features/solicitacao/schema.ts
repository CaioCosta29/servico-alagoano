import { z } from 'zod';

export const periodos = ['MANHA', 'TARDE', 'NOITE'] as const;
export const urgencias = ['SEM_PRESSA', 'ESTA_SEMANA', 'AGORA'] as const;

export const DESCRICAO_MINIMA = 20;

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
    .regex(/^\d{2}\/\d{2}\/\d{4}$/, { message: 'Use o formato DD/MM/AAAA' }),
  periodo: z.enum(periodos),
});

export type SolicitacaoSchema = z.infer<typeof solicitacaoSchema>;
