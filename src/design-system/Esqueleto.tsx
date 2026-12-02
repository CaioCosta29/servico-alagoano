import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';

import { cor, espaco, raio } from '@/design-system/tokens';

type Props = {
  formato: 'lista' | 'grade';
  rotulo: string;
};

export function Esqueleto({ formato, rotulo }: Props) {
  const [opacidade] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const passo = (toValue: number) =>
      Animated.timing(opacidade, {
        toValue,
        duration: 700,
        useNativeDriver: Platform.OS !== 'web',
      });
    const pulso = Animated.loop(Animated.sequence([passo(0.5), passo(1)]));
    pulso.start();

    return () => pulso.stop();
  }, [opacidade]);

  return (
    <Animated.View
      style={[formato === 'grade' ? estilos.grade : estilos.lista, { opacity: opacidade }]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={rotulo}>
      {formato === 'grade'
        ? [1, 2, 3, 4, 5, 6].map((item) => <View key={item} style={estilos.quadro} />)
        : [1, 2, 3].map((item) => (
            <View key={item} style={estilos.cartao}>
              <View style={estilos.circulo} />
              <View style={estilos.linhas}>
                <View style={estilos.linhaLonga} />
                <View style={estilos.linhaCurta} />
                <View style={estilos.linhaLonga} />
              </View>
            </View>
          ))}
    </Animated.View>
  );
}

const barra = {
  height: espaco.x3,
  borderRadius: raio.pequeno,
  backgroundColor: cor.cinzaSuave,
} as const;

const estilos = StyleSheet.create({
  lista: {
    gap: espaco.x3,
    padding: espaco.x4,
  },
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: espaco.x3,
    padding: espaco.x5,
  },
  quadro: {
    width: '48%',
    height: espaco.x24,
    borderRadius: raio.cartao,
    backgroundColor: cor.cinzaSuave,
  },
  cartao: {
    flexDirection: 'row',
    gap: espaco.x3,
    padding: espaco.x4,
    borderRadius: raio.cartao,
    backgroundColor: cor.painel,
  },
  circulo: {
    width: espaco.x14,
    height: espaco.x14,
    borderRadius: raio.pilula,
    backgroundColor: cor.cinzaSuave,
  },
  linhas: {
    flex: 1,
    gap: espaco.x3,
    paddingVertical: espaco.x1,
  },
  linhaLonga: {
    ...barra,
    width: '80%',
  },
  linhaCurta: {
    ...barra,
    width: '50%',
  },
});
