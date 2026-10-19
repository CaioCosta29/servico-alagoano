import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

type CampoTextoProps<T extends FieldValues> = TextInputProps & {
  control: Control<T>;
  name: Path<T>;
  rotulo: string;
  /** Campo de texto longo: altura maior e cursor começando no topo. */
  multilinha?: boolean;
  /** Máscara: recebe o texto digitado e devolve o que fica no campo. */
  formatar?: (valor: string) => string;
};

export function CampoTexto<T extends FieldValues>({
  control,
  name,
  rotulo,
  multilinha = false,
  formatar,
  ...propsEntrada
}: CampoTextoProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={estilos.campo}>
          <Text style={estilos.rotulo}>{rotulo}</Text>

          <TextInput
            {...propsEntrada}
            style={estiloEntrada(multilinha, Boolean(error))}
            multiline={multilinha}
            textAlignVertical={multilinha ? 'top' : 'center'}
            value={value ?? ''}
            onChangeText={(texto) => onChange(formatar ? formatar(texto) : texto)}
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

function estiloEntrada(multilinha: boolean, comErro: boolean) {
  if (multilinha) return comErro ? estilos.longaComErro : estilos.longa;
  return comErro ? estilos.entradaComErro : estilos.entrada;
}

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
  longa: {
    ...entrada,
    minHeight: espaco.x24,
    paddingTop: espaco.x3,
  },
  longaComErro: {
    ...entrada,
    minHeight: espaco.x24,
    paddingTop: espaco.x3,
    borderColor: cor.erro,
  },
  erro: {
    ...tipografia.apoio,
    color: cor.erro,
    marginTop: espaco.x2,
  },
});
