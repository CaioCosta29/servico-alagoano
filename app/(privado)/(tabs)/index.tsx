import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { categorias } from '@/mocks/categorias';

export default function Inicio() {
  const margens = useSafeAreaInsets();

  return (
    <View style={estilos.tela}>
      <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x4 }]}>
        <View style={estilos.saudacao}>
          <Text style={estilos.boasVindas}>Boa tarde, Caio</Text>
          <Text style={estilos.pergunta}>Qual serviço você precisa?</Text>
        </View>

        <Pressable
          style={({ pressed }) => (pressed ? estilos.buscaPressionada : estilos.busca)}
          accessibilityRole="search">
          <Ionicons name="search" size={espaco.x5} color={cor.cinza} />
          <Text style={estilos.textoBusca}>Buscar serviço ou bairro</Text>
        </Pressable>
      </View>

      <FlatList
        data={categorias}
        keyExtractor={(categoria) => categoria.id}
        numColumns={2}
        columnWrapperStyle={estilos.coluna}
        ItemSeparatorComponent={() => <View style={estilos.separador} />}
        contentContainerStyle={estilos.conteudo}
        ListHeaderComponent={<Text style={estilos.secao}>Categorias</Text>}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: categoria }) => (
          <Pressable
            style={({ pressed }) => (pressed ? estilos.cartaoPressionado : estilos.cartao)}
            onPress={() => router.push(`/busca/${categoria.slug}`)}
            accessibilityRole="button"
            accessibilityLabel={categoria.nome}>
            <Ionicons
              name={categoria.icone as keyof typeof Ionicons.glyphMap}
              size={espaco.x6}
              color={cor.petroleo}
            />
            <Text style={estilos.nomeCategoria}>{categoria.nome}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const busca = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: espaco.x3,
  minHeight: alvoToque,
  paddingHorizontal: espaco.x4,
  backgroundColor: cor.painel,
  borderWidth: 1,
  borderColor: cor.bordaCampo,
  borderRadius: raio.medio,
} as const;

const cartao = {
  flex: 1,
  justifyContent: 'space-between',
  gap: espaco.x3,
  minHeight: espaco.x24,
  padding: espaco.x4,
  backgroundColor: cor.painel,
  borderWidth: 1,
  borderColor: cor.bordaCampo,
  borderRadius: raio.cartao,
} as const;

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cor.areia,
  },
  cabecalho: {
    gap: espaco.x5,
    paddingHorizontal: espaco.x5,
    paddingBottom: espaco.x4,
  },
  saudacao: {
    gap: espaco.x1,
  },
  boasVindas: {
    ...tipografia.corpo,
    color: cor.cinza,
  },
  pergunta: {
    ...tipografia.subtitulo,
    fontWeight: '700',
    color: cor.grafite,
  },
  busca,
  buscaPressionada: {
    ...busca,
    borderColor: cor.petroleo,
  },
  textoBusca: {
    ...tipografia.corpo,
    color: cor.cinza,
  },
  conteudo: {
    paddingHorizontal: espaco.x5,
    paddingBottom: espaco.x6,
  },
  secao: {
    ...tipografia.apoio,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: cor.cinza,
    paddingVertical: espaco.x3,
  },
  coluna: {
    gap: espaco.x3,
  },
  separador: {
    height: espaco.x3,
  },
  cartao,
  cartaoPressionado: {
    ...cartao,
    borderColor: cor.petroleo,
  },
  nomeCategoria: {
    ...tipografia.corpo,
    fontWeight: '500',
    color: cor.grafite,
  },
});
