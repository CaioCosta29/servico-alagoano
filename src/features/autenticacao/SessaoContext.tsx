import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { observarUsuario, sair } from '@/features/autenticacao/serviceAutenticacao';
import type { Usuario } from '@/types';

type Sessao = {
  usuario: Usuario | null;
  /** True até o Firebase dizer se existe sessão. */
  carregando: boolean;
  sair: () => Promise<void>;
};

const SessaoContext = createContext<Sessao | null>(null);

export function SessaoProvider({ children }: { children: ReactNode }) {
  // undefined = ainda não sabemos; null = sem sessão.
  const [usuario, setUsuario] = useState<Usuario | null | undefined>(undefined);

  useEffect(() => observarUsuario(setUsuario), []);

  const valor = useMemo<Sessao>(
    () => ({ usuario: usuario ?? null, carregando: usuario === undefined, sair }),
    [usuario],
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
