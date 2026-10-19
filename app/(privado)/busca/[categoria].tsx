import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Botao } from '@/design-system/Botao';
import { Chip } from '@/design-system/Chip';
import { EstadoVazio } from '@/design-system/EstadoVazio';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { ProfissionalCard } from '@/features/profissional/ProfissionalCard';
import { bairros } from '@/mocks/bairros';
import { acharCategoria } from '@/mocks/categorias';
import { buscarProfissionais } from '@/mocks/profissionais';
import type { NivelUrgencia, Profissional } from '@/types';

const urgencias: { valor: NivelUrgencia; rotulo: string }[] = [
  { valor: 'SEM_PRESSA', rotulo: 'Sem pressa' },
  { valor: 'ESTA_SEMANA', rotulo: 'Esta semana' },
  { valor: 'AGORA', rotulo: 'Agora' },
];

type Resultado = {
  chave: string;
  itens: Profissional[];
  erro: string | null;
};

const BAIRRO_PADRAO = bairros[0].id;
const URGENCIA_PADRAO: NivelUrgencia = 'ESTA_SEMANA';

export default function Busca() {
  const { categoria: slug } = useLocalSearchParams<{ categoria: string }>();
  const margens = useSafeAreaInsets();

  const categoria = acharCategoria(slug);
  const [bairroSelecionado, setBairroSelecionado] = useState(BAIRRO_PADRAO);
  const [urgenciaSelecionada, setUrgenciaSelecionada] = useState<NivelUrgencia>(URGENCIA_PADRAO);

  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState<Resultado | null>(null);

  const bairro = bairros.find((item) => item.id === bairroSelecionado);
  const chave = `${slug}|${bairro?.nome ?? ''}#${tentativa}`;

  // Carregando é derivado: vale enquanto o resultado em mãos não for
  // o da consulta atual. Evita setState síncrono dentro do efeito.
  const carregando = resultado?.chave !== chave;
  const erro = resultado?.chave === chave ? resultado.erro : null;
  const itens = resultado?.chave === chave ? resultado.itens : [];

  useEffect(() => {
    if (!bairro || !categoria) return;

    let ativo = true;

    buscarProfissionais(categoria.slug, bairro.nome)
      .then((lista) => {
        if (ativo) setResultado({ chave, itens: lista, erro: null });
      })
      .catch(() => {
        if (ativo) {
          setResultado({
            chave,
            itens: [],
            erro: 'Não foi possível carregar os profissionais.',
          });
        }
      });

    return () => {
      ativo = false;
    };
  }, [bairro, categoria, chave]);

  const tentarNovamente = () => setTentativa((valor) => valor + 1);

  const limparFiltros = () => {
    setBairroSelecionado(BAIRRO_PADRAO);
    setUrgenciaSelecionada(URGENCIA_PADRAO);
  };

  return (
    <View style={estilos.tela}>
      <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x2 }]}>
        <View style={estilos.titulo}>
          <Pressable
            style={({ pressed }) => (pressed ? estilos.voltarPressionado : estilos.voltar)}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Voltar">
            <Ionicons name="chevron-back" size={espaco.x6} color={cor.petroleo} />
          </Pressable>
          <Text style={estilos.nomeCategoria}>{categoria?.nome ?? 'Busca'}</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={estilos.filtros}>
          {bairros.map((item) => (
            <Chip
              key={item.id}
              rotulo={item.nome}
              selecionado={item.id === bairroSelecionado}
              onPress={() => setBairroSelecionado(item.id)}
            />
          ))}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={estilos.filtros}>
          {urgencias.map((item) => (
            <Chip
              key={item.valor}
              rotulo={item.rotulo}
              selecionado={item.valor === urgenciaSelecionada}
              onPress={() => setUrgenciaSelecionada(item.valor)}
            />
          ))}
        </ScrollView>
      </View>

      {carregando ? (
        <View style={estilos.centralizado}>
          <ActivityIndicator size="large" color={cor.petroleo} />
          <Text style={estilos.textoApoio}>Procurando profissionais…</Text>
        </View>
      ) : erro ? (
        <View style={estilos.centralizado}>
          <Ionicons name="cloud-offline-outline" size={espaco.x8} color={cor.erro} />
          <Text style={estilos.tituloErro}>{erro}</Text>
          <Text style={estilos.textoApoio}>Verifique sua conexão e tente de novo.</Text>
          <View style={estilos.acaoErro}>
            <Botao titulo="Tentar novamente" onPress={tentarNovamente} />
          </View>
        </View>
      ) : (
        <FlatList
          data={itens}
          keyExtractor={(item) => item.id}
          contentContainerStyle={estilos.lista}
          ItemSeparatorComponent={() => <View style={estilos.separador} />}
          ListHeaderComponent={
            itens.length > 0 ? (
              <Text style={estilos.resumo}>
                {itens.length}
                {itens.length === 1 ? ' profissional' : ' profissionais'} em {bairro?.nome}
              </Text>
            ) : null
          }
          ListEmptyComponent={
            <EstadoVazio
              icone="search-outline"
              titulo="Nenhum profissional nesta combinação de filtros"
              descricao="Tente outro bairro ou outro nível de urgência."
              acao={{ rotulo: 'Limpar filtros', onPress: limparFiltros }}
            />
          }
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ProfissionalCard
              profissional={item}
              categoriaSlug={slug}
              bairroNome={bairro?.nome ?? ''}
              onPress={() => router.push(`/profissional/${item.id}`)}
            />
          )}
        />
      )}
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
    gap: espaco.x3,
    paddingBottom: espaco.x3,
    borderBottomWidth: 1,
    borderBottomColor: cor.bordaCampo,
  },
  titulo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x2,
    paddingHorizontal: espaco.x3,
  },
  voltar,
  voltarPressionado: {
    ...voltar,
    backgroundColor: cor.areia,
  },
  nomeCategoria: {
    ...tipografia.subtitulo,
    fontWeight: '700',
    color: cor.grafite,
  },
  filtros: {
    gap: espaco.x2,
    paddingHorizontal: espaco.x4,
  },
  centralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x3,
    paddingHorizontal: espaco.x6,
  },
  textoApoio: {
    ...tipografia.corpo,
    color: cor.cinza,
    textAlign: 'center',
  },
  tituloErro: {
    ...tipografia.destaque,
    color: cor.grafite,
    textAlign: 'center',
  },
  acaoErro: {
    width: '100%',
    maxWidth: 320,
  },
  lista: {
    flexGrow: 1,
    padding: espaco.x4,
  },
  separador: {
    height: espaco.x3,
  },
  resumo: {
    ...tipografia.apoio,
    color: cor.cinza,
    marginBottom: espaco.x3,
  },
});
