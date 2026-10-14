import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';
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

        <Pressable style={estilos.busca} accessibilityRole="search">
          <Ionicons name="search" size={espaco.x5} color={cor.cinza} />
          <Text style={estilos.textoBusca}>Buscar serviço ou bairro</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={estilos.conteudo}
        showsVerticalScrollIndicator={false}>
        <Text style={estilos.secao}>Categorias</Text>

        <View style={estilos.grade}>
          {categorias.map((categoria) => (
            <Link key={categoria.id} href={`/busca/${categoria.slug}`} asChild>
              <Pressable style={estilos.cartao} accessibilityRole="button">
                <Ionicons
                  name={categoria.icone as keyof typeof Ionicons.glyphMap}
                  size={espaco.x6}
                  color={cor.petroleo}
                />
                <Text style={estilos.nomeCategoria}>{categoria.nome}</Text>
              </Pressable>
            </Link>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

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
  busca: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x3,
    minHeight: espaco.x12,
    paddingHorizontal: espaco.x4,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.medio,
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
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaco.x3,
  },
  cartao: {
    flexGrow: 1,
    flexBasis: '45%',
    justifyContent: 'space-between',
    gap: espaco.x3,
    minHeight: espaco.x24,
    padding: espaco.x4,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.cartao,
  },
  nomeCategoria: {
    ...tipografia.corpo,
    fontWeight: '500',
    color: cor.grafite,
  },
});
