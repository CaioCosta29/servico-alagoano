import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cor, espaco, gradienteAutenticacao, raio, tipografia } from '@/design-system/tokens';

type Props = {
  children: ReactNode;
};

export function FundoAutenticacao({ children }: Props) {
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
        <View style={[estilos.marca, { paddingTop: margens.top + espaco.x6 }]}>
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

const estilos = StyleSheet.create({
  gradiente: {
    flex: 1,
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
