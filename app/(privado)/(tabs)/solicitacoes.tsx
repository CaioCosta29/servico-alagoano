import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge, type TomBadge } from '@/design-system/Badge';
import { EstadoVazio } from '@/design-system/EstadoVazio';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { listarSolicitacoes } from '@/features/solicitacao/serviceSolicitacao';
import type { Solicitacao, StatusSolicitacao } from '@/types';

const rotuloStatus: Record<StatusSolicitacao, string> = {
  AGUARDANDO: 'Aguardando resposta',
  ACEITA: 'Aceita',
  RECUSADA: 'Recusada',
  EXPIRADA: 'Expirada',
};

const tomStatus: Record<StatusSolicitacao, TomBadge> = {
  AGUARDANDO: 'aguardando',
  ACEITA: 'sucesso',
  RECUSADA: 'erro',
  EXPIRADA: 'neutro',
};

export default function Solicitacoes() {
  const margens = useSafeAreaInsets();
  const [itens, setItens] = useState<Solicitacao[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;

    listarSolicitacoes().then((resultado) => {
      if (!ativo) return;
      setItens(resultado);
      setCarregando(false);
    });

    return () => {
      ativo = false;
    };
  }, []);

  return (
    <View style={estilos.tela}>
      <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x6 }]}>
        <Text style={estilos.titulo}>Solicitações</Text>
      </View>

      {carregando ? (
        <View style={estilos.carregando}>
          <ActivityIndicator size="large" color={cor.petroleo} />
          <Text style={estilos.textoCarregando}>Carregando suas solicitações…</Text>
        </View>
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
                  {item.categoriaNome} · {item.criadaEm}
                </Text>
              </View>

              <Badge rotulo={rotuloStatus[item.status]} tom={tomStatus[item.status]} />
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
