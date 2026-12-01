import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Usuario } from '@/types';

/**
 * Usuário da sessão mock, o mesmo para qualquer login. Quando o login
 * passar a ser o Firebase Auth, vem do usuarios/{uid}.
 */
const USUARIO_MOCK: Usuario = {
  nome: 'Camila Nogueira',
  email: 'camila.nogueira@exemplo.com',
  iniciais: 'CN',
};

type Sessao = {
  estaLogado: boolean;
  usuario: Usuario;
  entrar: () => void;
  sair: () => void;
};

const SessaoContext = createContext<Sessao | null>(null);

export function SessaoProvider({ children }: { children: ReactNode }) {
  const [estaLogado, setEstaLogado] = useState(false);

  const valor = useMemo<Sessao>(
    () => ({
      estaLogado,
      usuario: USUARIO_MOCK,
      entrar: () => setEstaLogado(true),
      sair: () => setEstaLogado(false),
    }),
    [estaLogado],
  );

  return <SessaoContext.Provider value={valor}>{children}</SessaoContext.Provider>;
}

export function useSessao() {
  const contexto = useContext(SessaoContext);

  if (!contexto) {
    throw new Error('useSessao precisa estar dentro de um SessaoProvider');
  }

  return contexto;
}
