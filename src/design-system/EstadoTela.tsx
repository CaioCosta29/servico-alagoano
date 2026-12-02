import Ionicons from '@expo/vector-icons/Ionicons';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/design-system/Botao';
import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

type Props = {
  tipo?: 'vazio' | 'erro' | 'carregando';
  icone?: keyof typeof Ionicons.glyphMap;
  titulo: string;
  descricao?: string;
  acao?: {
    rotulo: string;
    onPress: () => void;
  };
};

export function EstadoTela({ tipo = 'vazio', icone, titulo, descricao, acao }: Props) {
  const erro = tipo === 'erro';

  return (
    <View style={estilos.area} accessibilityRole={erro ? 'alert' : undefined}>
      <View style={erro ? estilos.molduraErro : estilos.moldura}>
        {tipo === 'carregando' ? (
          <ActivityIndicator size="large" color={cor.petroleo} />
        ) : (
          <Ionicons
            name={icone ?? (erro ? 'cloud-offline-outline' : 'file-tray-outline')}
            size={espaco.x8}
            color={erro ? cor.erro : cor.petroleo}
          />
        )}
      </View>

      <Text style={estilos.titulo}>{titulo}</Text>
      {descricao ? <Text style={estilos.descricao}>{descricao}</Text> : null}

      {acao ? (
        <View style={estilos.acao}>
          <Botao titulo={acao.rotulo} onPress={acao.onPress} />
        </View>
      ) : null}
    </View>
  );
}

const moldura = {
  width: espaco.x20,
  height: espaco.x20,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: espaco.x2,
  borderRadius: raio.pilula,
  backgroundColor: cor.petroleoSuave,
} as const;

const estilos = StyleSheet.create({
  area: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x2,
    paddingHorizontal: espaco.x6,
    paddingVertical: espaco.x10,
  },
  moldura,
  molduraErro: {
    ...moldura,
    backgroundColor: cor.erroSuave,
  },
  titulo: {
    ...tipografia.destaque,
    color: cor.grafite,
    textAlign: 'center',
  },
  descricao: {
    ...tipografia.corpo,
    color: cor.cinza,
    textAlign: 'center',
  },
  acao: {
    width: '100%',
    maxWidth: 320,
    marginTop: espaco.x2,
  },
});
