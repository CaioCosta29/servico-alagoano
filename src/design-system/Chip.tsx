import { Pressable, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

type Props = {
  rotulo: string;
  selecionado?: boolean;
  onPress?: () => void;
};

export function Chip({ rotulo, selecionado = false, onPress }: Props) {
  return (
    <Pressable
      style={selecionado ? estilos.chipSelecionado : estilos.chip}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: selecionado }}>
      <Text style={selecionado ? estilos.textoSelecionado : estilos.texto}>{rotulo}</Text>
      {selecionado ? <Ionicons name="checkmark" size={14} color={cor.areia} /> : null}
    </Pressable>
  );
}

const chip = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: espaco.x2,
  height: espaco.x9,
  paddingHorizontal: espaco.x3,
  borderWidth: 1,
  borderRadius: raio.medio,
  backgroundColor: cor.painel,
  borderColor: cor.bordaCampo,
} as const;

const estilos = StyleSheet.create({
  chip,
  chipSelecionado: {
    ...chip,
    backgroundColor: cor.petroleo,
    borderColor: cor.petroleo,
  },
  texto: {
    ...tipografia.apoio,
    color: cor.grafite,
  },
  textoSelecionado: {
    ...tipografia.apoio,
    fontWeight: '600',
    color: cor.areia,
  },
});
