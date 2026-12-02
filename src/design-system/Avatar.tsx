import { StyleSheet, Text, View } from 'react-native';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

type Props = {
  texto: string;
  tamanho?: 'medio' | 'grande';
};

export function Avatar({ texto, tamanho = 'medio' }: Props) {
  const grande = tamanho === 'grande';

  return (
    <View style={grande ? estilos.grande : estilos.medio}>
      <Text style={grande ? estilos.textoGrande : estilos.textoMedio}>{texto}</Text>
    </View>
  );
}

const circulo = {
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: raio.pilula,
  backgroundColor: cor.petroleo,
} as const;

const estilos = StyleSheet.create({
  medio: {
    ...circulo,
    width: espaco.x14,
    height: espaco.x14,
  },
  grande: {
    ...circulo,
    width: espaco.x20,
    height: espaco.x20,
  },
  textoMedio: {
    ...tipografia.subtitulo,
    color: cor.areia,
  },
  textoGrande: {
    ...tipografia.titulo,
    color: cor.areia,
  },
});
