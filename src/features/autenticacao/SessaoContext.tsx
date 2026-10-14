import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

type Sessao = {
  estaLogado: boolean;
  entrar: () => void;
  sair: () => void;
};

const SessaoContext = createContext<Sessao | null>(null);

export function SessaoProvider({ children }: { children: ReactNode }) {
  const [estaLogado, setEstaLogado] = useState(false);

  const valor = useMemo<Sessao>(
    () => ({
      estaLogado,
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
