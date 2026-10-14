import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

type CampoTextoProps<T extends FieldValues> = TextInputProps & {
  control: Control<T>;
  name: Path<T>;
  rotulo: string;
};

export function CampoTexto<T extends FieldValues>({ control, name, rotulo, ...propsEntrada }: CampoTextoProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={estilos.campo}>
          <Text style={estilos.rotulo}>{rotulo}</Text>

          <TextInput
            {...propsEntrada}
            style={error ? estilos.entradaComErro : estilos.entrada}
            value={value ?? ''}
            onChangeText={onChange}
            onBlur={onBlur}
            selectionColor={cor.petroleo}
            accessibilityLabel={rotulo}
          />

          {error ? <Text style={estilos.erro}>{error.message}</Text> : null}
        </View>
      )}
    />
  );
}

const entrada = {
  ...tipografia.corpo,
  minHeight: espaco.x12,
  paddingHorizontal: espaco.x4,
  paddingVertical: espaco.x3,
  color: cor.grafite,
  backgroundColor: cor.painel,
  borderWidth: 1,
  borderColor: cor.bordaCampo,
  borderRadius: raio.medio,
} as const;

const estilos = StyleSheet.create({
  campo: {
    marginBottom: espaco.x5,
  },
  rotulo: {
    ...tipografia.rotulo,
    color: cor.grafite,
    marginBottom: espaco.x2,
  },
  entrada,
  entradaComErro: {
    ...entrada,
    borderColor: cor.erro,
  },
  erro: {
    ...tipografia.apoio,
    color: cor.erro,
    marginTop: espaco.x2,
  },
});
