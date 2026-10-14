import { StyleSheet, Text, View } from 'react-native';

import { cor, espaco, tipografia } from '@/design-system/tokens';

export default function Solicitacoes() {
  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Solicitações</Text>
      <Text style={estilos.apoio}>Você ainda não enviou nenhuma solicitação.</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x2,
    paddingHorizontal: espaco.x6,
    backgroundColor: cor.areia,
  },
  titulo: {
    ...tipografia.subtitulo,
    color: cor.grafite,
  },
  apoio: {
    ...tipografia.corpo,
    color: cor.cinza,
    textAlign: 'center',
  },
});
