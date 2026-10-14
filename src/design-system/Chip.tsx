import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';

type Props = {
  rotulo: string;
  selecionado?: boolean;
  onPress?: () => void;
};

export function Chip({ rotulo, selecionado = false, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => {
        if (selecionado) return pressed ? estilos.selecionadoPressionado : estilos.selecionado;
        return pressed ? estilos.chipPressionado : estilos.chip;
      }}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: selecionado }}>
      <Text style={selecionado ? estilos.textoSelecionado : estilos.texto}>{rotulo}</Text>
      {selecionado ? <Ionicons name="checkmark" size={16} color={cor.areia} /> : null}
    </Pressable>
  );
}

const chip = {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: espaco.x2,
  minHeight: alvoToque,
  minWidth: alvoToque,
  paddingHorizontal: espaco.x4,
  borderWidth: 1,
  borderRadius: raio.medio,
  backgroundColor: cor.painel,
  borderColor: cor.bordaCampo,
} as const;

const selecionado = {
  ...chip,
  backgroundColor: cor.petroleo,
  borderColor: cor.petroleo,
} as const;

const estilos = StyleSheet.create({
  chip,
  chipPressionado: {
    ...chip,
    backgroundColor: cor.areia,
  },
  selecionado,
  selecionadoPressionado: {
    ...selecionado,
    backgroundColor: cor.petroleoPressionado,
    borderColor: cor.petroleoPressionado,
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
