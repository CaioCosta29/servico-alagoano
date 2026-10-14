import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/design-system/Botao';
import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

type Props = {
  icone: keyof typeof Ionicons.glyphMap;
  titulo: string;
  descricao: string;
  acao?: {
    rotulo: string;
    onPress: () => void;
  };
};

export function EstadoVazio({ icone, titulo, descricao, acao }: Props) {
  return (
    <View style={estilos.area}>
      <View style={estilos.moldura}>
        <Ionicons name={icone} size={espaco.x8} color={cor.cinza} />
      </View>

      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.descricao}>{descricao}</Text>

      {acao ? (
        <View style={estilos.acao}>
          <Botao titulo={acao.rotulo} onPress={acao.onPress} />
        </View>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  area: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x2,
    paddingHorizontal: espaco.x6,
    paddingVertical: espaco.x10,
  },
  moldura: {
    width: espaco.x16,
    height: espaco.x16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: espaco.x2,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.pilula,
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
