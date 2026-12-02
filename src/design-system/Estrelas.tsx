import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';

import { cor, espaco } from '@/design-system/tokens';

export function Estrelas({ nota }: { nota: number }) {
  const meias = Math.round(nota * 2);

  return (
    <View
      style={estilos.linha}
      accessible
      accessibilityLabel={`${nota.toFixed(1).replace('.', ',')} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((posicao) => (
        <Ionicons
          key={posicao}
          name={
            meias >= posicao * 2 ? 'star' : meias === posicao * 2 - 1 ? 'star-half' : 'star-outline'
          }
          size={espaco.x4}
          color={cor.grafite}
        />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: 'row',
  },
});
