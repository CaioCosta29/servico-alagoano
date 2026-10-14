import { z } from 'zod';

/**
 * Login não valida tamanho de senha: quem julga a senha é o backend.
 * Aqui só garantimos que o campo foi preenchido.
 */
export const loginSchema = z.object({
  email: z.email({ message: 'E-mail inválido' }),
  senha: z.string().min(1, { message: 'Informe a senha' }),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const cadastroSchema = z
  .object({
    nome: z.string().min(1, { message: 'O nome é obrigatório' }),
    email: z.email({ message: 'E-mail inválido' }),
    senha: z.string().min(8, { message: 'A senha deve ter pelo menos 8 caracteres' }),
    confirmarSenha: z
      .string()
      .min(8, { message: 'A confirmação de senha deve ter pelo menos 8 caracteres' }),
  })
  .refine((data) => data.senha === data.confirmarSenha, {
    message: 'As senhas não coincidem',
    path: ['confirmarSenha'],
  });

export type CadastroSchema = z.infer<typeof cadastroSchema>;
