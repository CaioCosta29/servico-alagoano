import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { cor, espaco, tipografia } from '@/design-system/tokens';
import { SessaoProvider } from '@/features/autenticacao/SessaoContext';
import { useConexao } from '@/features/rede/useConexao';

/** Faixa fixa no topo, acima de qualquer tela. */
function FaixaOffline() {
  const { conectado } = useConexao();
  const margens = useSafeAreaInsets();

  if (conectado) return null;

  return (
    <View
      style={[estilos.faixa, { paddingTop: margens.top + espaco.x2 }]}
      accessibilityRole="alert">
      <Text style={estilos.textoFaixa}>Sem conexão — mostrando dados salvos</Text>
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SessaoProvider>
        <View style={estilos.raiz}>
          <FaixaOffline />

          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: cor.areia },
            }}
          />
        </View>
      </SessaoProvider>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  raiz: {
    flex: 1,
    backgroundColor: cor.areia,
  },
  faixa: {
    paddingHorizontal: espaco.x4,
    paddingBottom: espaco.x2,
    backgroundColor: cor.erro,
  },
  textoFaixa: {
    ...tipografia.apoio,
    fontWeight: '600',
    color: cor.areia,
    textAlign: 'center',
  },
});
