import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge, type TomBadge } from '@/design-system/Badge';
import { EstadoVazio } from '@/design-system/EstadoVazio';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { formatarData, statusEfetivo } from '@/features/solicitacao/dominio';
import { observarSolicitacoes } from '@/features/solicitacao/serviceSolicitacao';
import type { Solicitacao, StatusEfetivo } from '@/types';

const rotuloStatus: Record<StatusEfetivo, string> = {
  AGUARDANDO: 'Aguardando resposta',
  ACEITA: 'Aceita',
  RECUSADA: 'Recusada',
  CANCELADA: 'Cancelada',
  EXPIRADA: 'Expirada',
};

const tomStatus: Record<StatusEfetivo, TomBadge> = {
  AGUARDANDO: 'aguardando',
  ACEITA: 'sucesso',
  RECUSADA: 'erro',
  CANCELADA: 'neutro',
  EXPIRADA: 'neutro',
};

type Resultado = { tentativa: number; itens: Solicitacao[]; erro: boolean };

export default function Solicitacoes() {
  const margens = useSafeAreaInsets();

  // Reavalia a expiração (RN-06) enquanto a tela está aberta.
  const [agora, setAgora] = useState(() => new Date());

  useEffect(() => {
    const relogio = setInterval(() => setAgora(new Date()), 60_000);
    return () => clearInterval(relogio);
  }, []);
  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState<Resultado | null>(null);

  const pronto = resultado !== null && resultado.tentativa === tentativa;
  const itens = pronto ? resultado.itens : [];

  useEffect(
    () =>
      observarSolicitacoes(
        (lista) => {
          setAgora(new Date());
          setResultado({ tentativa, itens: lista, erro: false });
        },
        () => setResultado({ tentativa, itens: [], erro: true }),
      ),
    [tentativa],
  );

  return (
    <View style={estilos.tela}>
      <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x6 }]}>
        <Text style={estilos.titulo}>Solicitações</Text>
      </View>

      {!pronto ? (
        <View style={estilos.carregando}>
          <ActivityIndicator size="large" color={cor.petroleo} />
          <Text style={estilos.textoCarregando}>Carregando suas solicitações…</Text>
        </View>
      ) : resultado.erro ? (
        <EstadoVazio
          icone="cloud-offline-outline"
          titulo="Não foi possível carregar suas solicitações"
          descricao="Verifique sua conexão e tente de novo."
          acao={{ rotulo: 'Tentar novamente', onPress: () => setTentativa((valor) => valor + 1) }}
        />
      ) : (
        <FlatList
          data={itens}
          keyExtractor={(item) => item.id}
          contentContainerStyle={estilos.lista}
          ItemSeparatorComponent={() => <View style={estilos.separador} />}
          ListEmptyComponent={
            <EstadoVazio
              icone="document-text-outline"
              titulo="Você ainda não solicitou nenhum serviço"
              descricao="Quando você enviar um pedido a um profissional, ele aparece aqui."
              acao={{ rotulo: 'Buscar profissionais', onPress: () => router.push('/') }}
            />
          }
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => (pressed ? estilos.itemPressionado : estilos.item)}
              onPress={() => router.push(`/solicitacao/${item.id}`)}
              accessibilityRole="button"
              accessibilityLabel={`Ver solicitação para ${item.profissionalNome}`}>
              <View style={estilos.identificacao}>
                <Text style={estilos.nome}>{item.profissionalNome}</Text>
                <Text style={estilos.detalhe}>
                  {item.categoriaNome} · {formatarData(item.criadaEm)}
                </Text>
              </View>

              <Badge
                rotulo={rotuloStatus[statusEfetivo(item, agora)]}
                tom={tomStatus[statusEfetivo(item, agora)]}
              />
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const item = {
  gap: espaco.x3,
  minHeight: alvoToque,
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
    paddingHorizontal: espaco.x5,
    paddingBottom: espaco.x4,
  },
  titulo: {
    ...tipografia.subtitulo,
    fontWeight: '700',
    color: cor.grafite,
  },
  carregando: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x4,
  },
  textoCarregando: {
    ...tipografia.corpo,
    color: cor.cinza,
  },
  lista: {
    flexGrow: 1,
    paddingHorizontal: espaco.x5,
    paddingBottom: espaco.x8,
  },
  separador: {
    height: espaco.x3,
  },
  item,
  itemPressionado: {
    ...item,
    borderColor: cor.petroleo,
  },
  identificacao: {
    gap: espaco.x1,
  },
  nome: {
    ...tipografia.destaque,
    color: cor.grafite,
  },
  detalhe: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
});
