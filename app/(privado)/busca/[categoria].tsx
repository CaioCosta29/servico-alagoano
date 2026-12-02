import Ionicons from '@expo/vector-icons/Ionicons';
import * as Location from 'expo-location';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Botao } from '@/design-system/Botao';
import { Chip } from '@/design-system/Chip';
import { EstadoVazio } from '@/design-system/EstadoVazio';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { acharCategoria, listarBairros } from '@/features/catalogo/serviceCatalogo';
import { ProfissionalCard } from '@/features/profissional/ProfissionalCard';
import { buscarProfissionais } from '@/features/profissional/serviceProfissional';
import type { Bairro, NivelUrgencia, Profissional } from '@/types';

const urgencias: { valor: NivelUrgencia; rotulo: string }[] = [
  { valor: 'SEM_PRESSA', rotulo: 'Sem pressa' },
  { valor: 'ESTA_SEMANA', rotulo: 'Esta semana' },
  { valor: 'AGORA', rotulo: 'Agora' },
];

type Catalogo = {
  chave: string;
  bairros: Bairro[];
  nomeCategoria: string | null;
  erro: boolean;
};

type Resultado = {
  chave: string;
  itens: Profissional[];
  erro: string | null;
};

/** Tira acento e caixa para casar "Pajucara" com "Pajuçara". */
function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/** Bairro de partida da busca. Os chips vêm do Firestore, em ordem alfabética. */
const BAIRRO_PADRAO = 'ponta-verde';
const URGENCIA_PADRAO: NivelUrgencia = 'ESTA_SEMANA';

export default function Busca() {
  const { categoria: slug } = useLocalSearchParams<{ categoria: string }>();
  const margens = useSafeAreaInsets();

  const [bairroSelecionado, setBairroSelecionado] = useState(BAIRRO_PADRAO);
  const [urgenciaSelecionada, setUrgenciaSelecionada] = useState<NivelUrgencia>(URGENCIA_PADRAO);

  const [tentativa, setTentativa] = useState(0);
  const [catalogo, setCatalogo] = useState<Catalogo | null>(null);
  const [resultado, setResultado] = useState<Resultado | null>(null);

  // Carregando é derivado: vale enquanto o que está em mãos não for o da
  // consulta atual. Evita setState síncrono dentro do efeito.
  const chaveCatalogo = `${slug}#${tentativa}`;
  const catalogoPronto = catalogo !== null && catalogo.chave === chaveCatalogo;
  const bairros = catalogoPronto ? catalogo.bairros : [];
  const nomeCategoria = catalogoPronto ? catalogo.nomeCategoria : null;

  const bairro = bairros.find((item) => item.id === bairroSelecionado);
  const chave = `${slug}|${bairro?.nome ?? ''}#${tentativa}`;
  const resultadoPronto = resultado !== null && resultado.chave === chave;

  const carregando = !catalogoPronto || (bairro !== undefined && !resultadoPronto);
  const erro =
    catalogoPronto && catalogo.erro
      ? 'Não foi possível carregar os bairros.'
      : resultadoPronto
        ? resultado.erro
        : null;
  const itens = bairro !== undefined && resultadoPronto ? resultado.itens : [];

  useEffect(() => {
    let ativo = true;

    Promise.all([listarBairros(), acharCategoria(slug)])
      .then(([lista, categoria]) => {
        if (ativo) {
          setCatalogo({
            chave: chaveCatalogo,
            bairros: lista,
            nomeCategoria: categoria?.nome ?? null,
            erro: false,
          });
        }
      })
      .catch(() => {
        if (ativo) {
          setCatalogo({ chave: chaveCatalogo, bairros: [], nomeCategoria: null, erro: true });
        }
      });

    return () => {
      ativo = false;
    };
  }, [slug, chaveCatalogo]);

  useEffect(() => {
    if (!bairro) return;

    let ativo = true;

    buscarProfissionais(slug, bairro.nome)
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
  }, [slug, bairro, chave]);

  const tentarNovamente = () => setTentativa((valor) => valor + 1);

  const [localizando, setLocalizando] = useState(false);
  const [avisoLocal, setAvisoLocal] = useState<string | null>(null);

  // RN-08 e RNF-06: a posição lida é sempre a de quem busca, nunca a
  // de um profissional. Serve só para pré-selecionar o chip de bairro.
  const usarMinhaLocalizacao = async () => {
    setLocalizando(true);
    setAvisoLocal(null);

    try {
      const permissao = await Location.requestForegroundPermissionsAsync();

      if (!permissao.granted) {
        setAvisoLocal('Sem acesso à localização. Escolha o bairro na lista acima.');
        return;
      }

      const posicao = await Location.getCurrentPositionAsync({});
      const [endereco] = await Location.reverseGeocodeAsync({
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
      });

      const candidatos = [endereco?.district, endereco?.subregion, endereco?.name]
        .filter((valor): valor is string => Boolean(valor))
        .map(normalizar);

      const encontrado = bairros.find((item) => candidatos.includes(normalizar(item.nome)));

      if (!encontrado) {
        setAvisoLocal('Não atendemos sua região ainda. Escolha um bairro da lista.');
        return;
      }

      setBairroSelecionado(encontrado.id);
    } catch {
      setAvisoLocal('Não foi possível ler sua localização. Escolha o bairro na lista.');
    } finally {
      setLocalizando(false);
    }
  };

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
          <Text style={estilos.nomeCategoria}>
            {catalogoPronto ? (nomeCategoria ?? 'Busca') : ''}
          </Text>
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

        <View style={estilos.linhaLocal}>
          <Pressable
            style={({ pressed }) => (pressed ? estilos.localPressionado : estilos.local)}
            onPress={usarMinhaLocalizacao}
            disabled={localizando}
            accessibilityRole="button">
            <Ionicons name="navigate-outline" size={espaco.x5} color={cor.petroleo} />
            <Text style={estilos.textoLocal}>
              {localizando ? 'Localizando…' : 'Usar minha localização'}
            </Text>
          </Pressable>
        </View>

        {avisoLocal ? <Text style={estilos.avisoLocal}>{avisoLocal}</Text> : null}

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
            ) : undefined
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

const local = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: espaco.x2,
  minHeight: alvoToque,
  paddingHorizontal: espaco.x4,
  backgroundColor: cor.painel,
  borderWidth: 1,
  borderColor: cor.petroleo,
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
  linhaLocal: {
    flexDirection: 'row',
    paddingHorizontal: espaco.x4,
  },
  local,
  localPressionado: {
    ...local,
    backgroundColor: cor.areia,
  },
  textoLocal: {
    ...tipografia.apoio,
    fontWeight: '600',
    color: cor.petroleo,
  },
  avisoLocal: {
    ...tipografia.apoio,
    color: cor.cinza,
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
