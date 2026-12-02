import { router } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Botao } from '@/design-system/Botao';
import { ItemLista } from '@/design-system/ItemLista';
import { cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { useSessao } from '@/features/autenticacao/SessaoContext';
import { rotuloConexao, useConexao } from '@/features/rede/useConexao';

export default function Perfil() {
  const { sair, usuario } = useSessao();
  const conexao = useConexao();
  const margens = useSafeAreaInsets();

  // Ao sair, o usuário some antes de o layout redirecionar.
  if (!usuario) return null;

  const emBreve = (recurso: string) =>
    Alert.alert('Em breve', `${recurso} estará disponível numa próxima versão.`);

  return (
    <ScrollView
      style={estilos.tela}
      contentContainerStyle={[
        estilos.conteudo,
        { paddingTop: margens.top + espaco.x6, paddingBottom: espaco.x8 },
      ]}
      showsVerticalScrollIndicator={false}>
      <View style={estilos.cabecalho}>
        <View style={estilos.avatar}>
          <Text style={estilos.iniciais}>{usuario.iniciais}</Text>
        </View>

        <View style={estilos.identificacao}>
          <Text style={estilos.nome}>{usuario.nome}</Text>
          <Text style={estilos.email}>{usuario.email}</Text>
        </View>
      </View>

      <View style={estilos.bloco}>
        <Text style={estilos.secao}>Minha conta</Text>

        <View style={estilos.lista}>
          <ItemLista
            rotulo="Editar dados"
            icone="person-outline"
            onPress={() => emBreve('A edição de dados')}
          />
          <ItemLista
            rotulo="Alterar senha"
            icone="lock-closed-outline"
            onPress={() => emBreve('A alteração de senha')}
          />
          <ItemLista
            rotulo="Verificar identidade"
            icone="shield-checkmark-outline"
            onPress={() => router.push('/verificacao')}
          />
        </View>
      </View>

      <View style={estilos.bloco}>
        <Text style={estilos.secao}>Trabalhe conosco</Text>

        <View style={estilos.destaque}>
          <Text style={estilos.chamada}>Ofereça seus serviços</Text>
          <Text style={estilos.apoio}>
            Cadastre as categorias que você atende e apareça para quem procura na sua cidade.
          </Text>
          <Botao
            titulo="Quero oferecer meus serviços"
            onPress={() => emBreve('O cadastro de profissional')}
          />
        </View>
      </View>

      <View style={estilos.bloco}>
        <Text style={estilos.secao}>Informações do app</Text>

        <View style={estilos.infoCartao}>
          <View style={estilos.linhaInfo}>
            <Text style={estilos.rotuloInfo}>Conexão</Text>
            <Text style={estilos.valorInfo}>{rotuloConexao(conexao)}</Text>
          </View>
        </View>
      </View>

      <Botao titulo="Sair" variante="secundario" onPress={sair} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cor.areia,
  },
  conteudo: {
    gap: espaco.x6,
    paddingHorizontal: espaco.x5,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x4,
  },
  avatar: {
    width: espaco.x16,
    height: espaco.x16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.pilula,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    backgroundColor: cor.painel,
  },
  iniciais: {
    ...tipografia.subtitulo,
    color: cor.cinza,
  },
  identificacao: {
    flex: 1,
    gap: espaco.x1,
  },
  nome: {
    ...tipografia.subtitulo,
    color: cor.grafite,
  },
  email: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
  bloco: {
    gap: espaco.x3,
  },
  secao: {
    ...tipografia.apoio,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: cor.cinza,
  },
  lista: {
    gap: espaco.x2,
  },
  destaque: {
    gap: espaco.x2,
    padding: espaco.x4,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.cartao,
  },
  chamada: {
    ...tipografia.destaque,
    color: cor.grafite,
  },
  apoio: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
  infoCartao: {
    padding: espaco.x4,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.cartao,
  },
  linhaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaco.x3,
  },
  rotuloInfo: {
    ...tipografia.corpo,
    color: cor.cinza,
  },
  valorInfo: {
    ...tipografia.destaque,
    color: cor.grafite,
  },
});
