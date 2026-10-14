import { StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/design-system/Botao';
import { cor, espaco, tipografia } from '@/design-system/tokens';
import { useSessao } from '@/features/autenticacao/SessaoContext';

export default function Perfil() {
  const { sair } = useSessao();

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Perfil</Text>
      <Text style={estilos.apoio}>Seus dados e verificação aparecem aqui.</Text>

      <View style={estilos.acoes}>
        <Botao titulo="Sair" onPress={sair} />
      </View>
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
  acoes: {
    alignSelf: 'stretch',
    marginTop: espaco.x4,
  },
});
