import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { DATA_TERMOS, VERSAO_TERMOS } from '@/features/autenticacao/schema';

const secoes: { titulo: string; paragrafos: string[] }[] = [
  {
    titulo: 'O que é o Serviço Alagoano',
    paragrafos: [
      'Um aplicativo que aproxima quem precisa de um serviço presencial de quem presta esse serviço em Maceió. Ele não processa pagamentos nem garante a execução do serviço: valor e execução são combinados entre as partes.',
    ],
  },
  {
    titulo: 'Quem é o controlador',
    paragrafos: [
      'Caio Costa, responsável pelo projeto acadêmico Serviço Alagoano.',
      'Contato: caiocostacbteste@gmail.com',
    ],
  },
  {
    titulo: 'Quais dados coletamos',
    paragrafos: [
      'Nome e e-mail, informados no cadastro. A senha é guardada pelo serviço de autenticação em formato protegido; nós não temos acesso a ela.',
      'Suas solicitações: o profissional escolhido, o tipo de serviço, o texto que você escreveu, a urgência, a data e o período preferidos e a situação do pedido.',
      'A data em que você aceitou este termo e a versão aceita.',
      'Sua localização só é lida se você tocar em "Usar minha localização", para sugerir o bairro. Nós não a guardamos.',
    ],
  },
  {
    titulo: 'Onde os dados ficam',
    paragrafos: [
      'No Firebase, serviço do Google, em servidores do Google Cloud, que podem estar fora do Brasil.',
    ],
  },
  {
    titulo: 'Para que usamos',
    paragrafos: [
      'Para você entrar na sua conta, enviar e acompanhar solicitações. Não vendemos seus dados nem os usamos para publicidade.',
    ],
  },
  {
    titulo: 'Por quanto tempo',
    paragrafos: [
      'Enquanto sua conta existir. Ao excluir a conta, apagamos seu cadastro e todas as suas solicitações. Você também pode excluir solicitações canceladas, recusadas ou expiradas uma a uma.',
    ],
  },
  {
    titulo: 'Seus direitos (art. 18 da LGPD)',
    paragrafos: [
      'Acesso: ver seus dados, nas telas Perfil e Solicitações.',
      'Correção: dados errados ou desatualizados são corrigidos por solicitação ao contato acima.',
      'Exclusão: apagar sua conta e seus dados em Perfil, na opção "Excluir minha conta".',
    ],
  },
];

export default function Termos() {
  const margens = useSafeAreaInsets();

  const voltar = () => (router.canGoBack() ? router.back() : router.replace('/login'));

  return (
    <View style={estilos.tela}>
      <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x2 }]}>
        <Pressable
          style={({ pressed }) => (pressed ? estilos.voltarPressionado : estilos.voltar)}
          onPress={voltar}
          accessibilityRole="button"
          accessibilityLabel="Voltar">
          <Ionicons name="chevron-back" size={espaco.x6} color={cor.petroleo} />
        </Pressable>
        <Text style={estilos.titulo}>Termos e privacidade</Text>
      </View>

      <ScrollView
        contentContainerStyle={[estilos.conteudo, { paddingBottom: margens.bottom + espaco.x8 }]}>
        {secoes.map((secao) => (
          <View key={secao.titulo} style={estilos.secao}>
            <Text style={estilos.subtitulo} accessibilityRole="header">
              {secao.titulo}
            </Text>
            {secao.paragrafos.map((paragrafo) => (
              <Text key={paragrafo} style={estilos.paragrafo}>
                {paragrafo}
              </Text>
            ))}
          </View>
        ))}

        <Text style={estilos.rodape}>
          Versão {VERSAO_TERMOS} · {DATA_TERMOS}
        </Text>
      </ScrollView>
    </View>
  );
}

const voltar = {
  minWidth: alvoToque,
  minHeight: alvoToque,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: raio.medio,
} as const;

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cor.areia,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x2,
    paddingHorizontal: espaco.x3,
    paddingBottom: espaco.x3,
    borderBottomWidth: 1,
    borderBottomColor: cor.bordaCampo,
  },
  voltar,
  voltarPressionado: {
    ...voltar,
    backgroundColor: cor.painel,
  },
  titulo: {
    ...tipografia.subtitulo,
    flex: 1,
    color: cor.grafite,
  },
  conteudo: {
    gap: espaco.x6,
    padding: espaco.x5,
  },
  secao: {
    gap: espaco.x2,
  },
  subtitulo: {
    ...tipografia.destaque,
    color: cor.grafite,
  },
  paragrafo: {
    ...tipografia.corpo,
    color: cor.grafite,
  },
  rodape: {
    ...tipografia.apoio,
    color: cor.cinza,
    textAlign: 'center',
  },
});
