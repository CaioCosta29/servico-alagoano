import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  alvoToque,
  cor,
  espaco,
  gradienteAutenticacao,
  raio,
  tipografia,
} from '@/design-system/tokens';

type Props = {
  children: ReactNode;
  /** Quando presente, mostra o botão de voltar sobre o gradiente. */
  aoVoltar?: () => void;
};

export function FundoAutenticacao({ children, aoVoltar }: Props) {
  const margens = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={gradienteAutenticacao.cores}
      locations={gradienteAutenticacao.posicoes}
      start={gradienteAutenticacao.inicio}
      end={gradienteAutenticacao.fim}
      style={estilos.gradiente}>
      <KeyboardAvoidingView
        style={estilos.gradiente}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {aoVoltar ? (
          <View style={[estilos.barraVoltar, { paddingTop: margens.top + espaco.x2 }]}>
            <Pressable
              style={({ pressed }) => (pressed ? estilos.voltarPressionado : estilos.voltar)}
              onPress={aoVoltar}
              accessibilityRole="button"
              accessibilityLabel="Voltar">
              <Ionicons name="chevron-back" size={espaco.x6} color={cor.petroleo} />
            </Pressable>
          </View>
        ) : null}

        <View
          style={[
            estilos.marca,
            { paddingTop: aoVoltar ? espaco.x2 : margens.top + espaco.x6 },
          ]}>
          <View style={estilos.logo}>
            <Ionicons name="home" size={28} color={cor.areia} />
          </View>
          <Text style={estilos.nome}>Serviço Alagoano</Text>
        </View>

        <View style={estilos.painel}>
          <ScrollView
            contentContainerStyle={[
              estilos.conteudo,
              { paddingBottom: margens.bottom + espaco.x6 },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const voltar = {
  minWidth: alvoToque,
  minHeight: alvoToque,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: raio.medio,
} as const;

const estilos = StyleSheet.create({
  gradiente: {
    flex: 1,
  },
  barraVoltar: {
    paddingHorizontal: espaco.x3,
  },
  voltar,
  voltarPressionado: {
    ...voltar,
    backgroundColor: cor.areia,
  },
  marca: {
    alignItems: 'center',
    gap: espaco.x3,
    paddingBottom: espaco.x6,
  },
  logo: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.grande,
    backgroundColor: cor.petroleo,
  },
  nome: {
    ...tipografia.subtitulo,
    color: cor.grafite,
  },
  painel: {
    flex: 1,
    backgroundColor: cor.painel,
    borderTopLeftRadius: raio.extra,
    borderTopRightRadius: raio.extra,
  },
  conteudo: {
    flexGrow: 1,
    padding: espaco.x6,
  },
});
