import { Pressable, StyleSheet, Text } from 'react-native';

import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';

type Props = {
  titulo: string;
  onPress: () => void;
  desabilitado?: boolean;
  variante?: 'primario' | 'secundario';
};

export function Botao({ titulo, onPress, desabilitado = false, variante = 'primario' }: Props) {
  const secundario = variante === 'secundario';

  return (
    <Pressable
      style={({ pressed }) => {
        if (desabilitado) return secundario ? estilos.secundarioDesabilitado : estilos.desabilitado;
        if (pressed) return secundario ? estilos.secundarioPressionado : estilos.pressionado;
        return secundario ? estilos.secundario : estilos.primario;
      }}
      onPress={onPress}
      disabled={desabilitado}
      accessibilityRole="button"
      accessibilityState={{ disabled: desabilitado }}>
      <Text style={secundario ? estilos.textoSecundario : estilos.texto}>{titulo}</Text>
    </Pressable>
  );
}

const base = {
  minHeight: alvoToque,
  minWidth: alvoToque,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: espaco.x6,
  marginTop: espaco.x3,
  borderRadius: raio.medio,
  borderWidth: 1,
} as const;

const primario = {
  ...base,
  backgroundColor: cor.petroleo,
  borderColor: cor.petroleo,
} as const;

const secundario = {
  ...base,
  backgroundColor: 'transparent',
  borderColor: cor.petroleo,
} as const;

const estilos = StyleSheet.create({
  primario,
  pressionado: {
    ...primario,
    backgroundColor: cor.petroleoPressionado,
    borderColor: cor.petroleoPressionado,
  },
  desabilitado: {
    ...primario,
    opacity: 0.5,
  },
  secundario,
  secundarioPressionado: {
    ...secundario,
    backgroundColor: cor.areia,
  },
  secundarioDesabilitado: {
    ...secundario,
    opacity: 0.5,
  },
  texto: {
    ...tipografia.botao,
    color: cor.areia,
  },
  textoSecundario: {
    ...tipografia.botao,
    color: cor.petroleo,
  },
});
