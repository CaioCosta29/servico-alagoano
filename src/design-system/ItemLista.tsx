import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';

type Props = {
  rotulo: string;
  icone: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
};

export function ItemLista({ rotulo, icone, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => (pressed ? estilos.itemPressionado : estilos.item)}
      onPress={onPress}
      accessibilityRole="button">
      <Ionicons name={icone} size={espaco.x5} color={cor.petroleo} />
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <Ionicons name="chevron-forward" size={espaco.x5} color={cor.cinza} />
    </Pressable>
  );
}

const item = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: espaco.x3,
  minHeight: alvoToque,
  paddingHorizontal: espaco.x4,
  backgroundColor: cor.painel,
  borderRadius: raio.medio,
} as const;

const estilos = StyleSheet.create({
  item,
  itemPressionado: {
    ...item,
    backgroundColor: cor.petroleoSuave,
  },
  rotulo: {
    ...tipografia.corpo,
    flex: 1,
    color: cor.grafite,
  },
});
