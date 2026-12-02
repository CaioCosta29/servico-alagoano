import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { excluirConta, observarUsuario, sair } from '@/features/autenticacao/serviceAutenticacao';
import type { Usuario } from '@/types';

type Sessao = {
  usuario: Usuario | null;
  /** True até o Firebase dizer se existe sessão. */
  carregando: boolean;
  sair: () => Promise<void>;
  excluirConta: (senha: string) => Promise<void>;
  /** Mensagem para a tela de login. */
  aviso: string | null;
};

const SessaoContext = createContext<Sessao | null>(null);

export function SessaoProvider({ children }: { children: ReactNode }) {
  // undefined = ainda não sabemos; null = sem sessão.
  const [usuario, setUsuario] = useState<Usuario | null | undefined>(undefined);

  const [aviso, setAviso] = useState<string | null>(null);

  useEffect(
    () =>
      observarUsuario((atual) => {
        setUsuario(atual);
        if (atual) setAviso(null);
      }),
    [],
  );

  const valor = useMemo<Sessao>(
    () => ({
      usuario: usuario ?? null,
      carregando: usuario === undefined,
      sair,
      // O redirecionamento para o login é automático; o aviso vai junto
      // pelo contexto.
      excluirConta: async (senha: string) => {
        await excluirConta(senha);
        setAviso('Sua conta e seus dados foram excluídos.');
      },
      aviso,
    }),
    [usuario, aviso],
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
