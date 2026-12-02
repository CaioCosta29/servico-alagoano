import { Redirect, Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { EstadoTela } from '@/design-system/EstadoTela';
import { cor } from '@/design-system/tokens';
import { useSessao } from '@/features/autenticacao/SessaoContext';

export default function PrivateLayout() {
  const { usuario, carregando } = useSessao();

  if (carregando) {
    return (
      <View style={estilos.carregando}>
        <EstadoTela tipo="carregando" titulo="Carregando…" />
      </View>
    );
  }

  if (usuario == null) {
    return <Redirect href="/login" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

const estilos = StyleSheet.create({
  carregando: {
    flex: 1,
    backgroundColor: cor.areia,
  },
});
