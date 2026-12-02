import { Redirect, Stack } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { cor } from '@/design-system/tokens';
import { useSessao } from '@/features/autenticacao/SessaoContext';

export default function PrivateLayout() {
  const { usuario, carregando } = useSessao();

  // Enquanto o Firebase não responde, não dá para saber se há sessão.
  if (carregando) {
    return (
      <View style={estilos.carregando}>
        <ActivityIndicator size="large" color={cor.petroleo} />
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
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cor.areia,
  },
});
