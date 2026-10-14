import { Pressable, StyleSheet, Text } from 'react-native';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

type Props = {
  titulo: string;
  onPress: () => void;
  desabilitado?: boolean;
};

export function Botao({ titulo, onPress, desabilitado = false }: Props) {
  return (
    <Pressable
      style={desabilitado ? estilos.botaoDesabilitado : estilos.botao}
      onPress={onPress}
      disabled={desabilitado}
      accessibilityRole="button"
      accessibilityState={{ disabled: desabilitado }}>
      <Text style={estilos.texto}>{titulo}</Text>
    </Pressable>
  );
}

const botao = {
  minHeight: espaco.x12,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: espaco.x6,
  marginTop: espaco.x3,
  backgroundColor: cor.petroleo,
  borderRadius: raio.medio,
} as const;

const estilos = StyleSheet.create({
  botao,
  botaoDesabilitado: {
    ...botao,
    opacity: 0.5,
  },
  texto: {
    ...tipografia.botao,
    color: cor.areia,
  },
});
