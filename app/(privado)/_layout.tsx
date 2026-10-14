import { Redirect, Stack } from 'expo-router';

import { useSessao } from '@/features/autenticacao/SessaoContext';

export default function PrivateLayout() {
  const { estaLogado } = useSessao();

  if (!estaLogado) {
    return <Redirect href="/login" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
