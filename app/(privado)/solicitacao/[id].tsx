import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge, type TomBadge } from '@/design-system/Badge';
import { Botao } from '@/design-system/Botao';
import { EstadoVazio } from '@/design-system/EstadoVazio';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { buscarSolicitacao } from '@/features/solicitacao/serviceSolicitacao';
import type { Periodo, Solicitacao, StatusSolicitacao } from '@/types';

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

const rotuloPeriodo: Record<Periodo, string> = {
  MANHA: 'pela manhã',
  TARDE: 'à tarde',
  NOITE: 'à noite',
};

export default function DetalheSolicitacao() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const margens = useSafeAreaInsets();

  const [solicitacao, setSolicitacao] = useState<Solicitacao | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;

    buscarSolicitacao(id).then((resultado) => {
      if (!ativo) return;
      setSolicitacao(resultado ?? null);
      setCarregando(false);
    });

    return () => {
      ativo = false;
    };
  }, [id]);

  const abrirWhatsApp = (telefone: string) => {
    const numero = telefone.replace(/\D/g, '');
    Linking.openURL(`https://wa.me/55${numero}`);
  };

  return (
    <View style={estilos.tela}>
      <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x2 }]}>
        <Pressable
          style={({ pressed }) => (pressed ? estilos.voltarPressionado : estilos.voltar)}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar">
          <Ionicons name="chevron-back" size={espaco.x6} color={cor.petroleo} />
        </Pressable>
        <Text style={estilos.tituloTela}>Solicitação</Text>
      </View>

      {carregando ? (
        <View style={estilos.centralizado}>
          <ActivityIndicator size="large" color={cor.petroleo} />
        </View>
      ) : !solicitacao ? (
        <EstadoVazio
          icone="document-text-outline"
          titulo="Solicitação não encontrada"
          descricao="Ela pode ter sido removida ou o link está errado."
          acao={{ rotulo: 'Ver minhas solicitações', onPress: () => router.replace('/solicitacoes') }}
        />
      ) : (
        <ScrollView contentContainerStyle={estilos.conteudo} showsVerticalScrollIndicator={false}>
          <View style={estilos.resumo}>
            <View style={estilos.avatar}>
              <Text style={estilos.iniciais}>{solicitacao.profissionalIniciais}</Text>
            </View>

            <View style={estilos.identificacao}>
              <Text style={estilos.nome}>{solicitacao.profissionalNome}</Text>
              <Text style={estilos.apoio}>{solicitacao.categoriaNome}</Text>
            </View>
          </View>

          <Badge
            rotulo={rotuloStatus[solicitacao.status]}
            tom={tomStatus[solicitacao.status]}
          />

          <View style={estilos.cartao}>
            <Text style={estilos.secao}>O que você pediu</Text>
            <Text style={estilos.descricao}>{solicitacao.descricao}</Text>
          </View>

          {solicitacao.status === 'ACEITA' ? (
            <>
              <View style={estilos.cartao}>
                <Text style={estilos.secao}>Data confirmada</Text>
                <Text style={estilos.valor}>{solicitacao.dataConfirmada}</Text>
              </View>

              <View style={estilos.cartao}>
                <Text style={estilos.secao}>Contato</Text>
                <Text style={estilos.valor}>{solicitacao.telefoneContato}</Text>
                <Text style={estilos.apoio}>
                  O contato foi liberado para os dois lados depois do aceite.
                </Text>

                {solicitacao.telefoneContato ? (
                  <View style={estilos.acao}>
                    <Botao
                      titulo="Abrir no WhatsApp"
                      onPress={() => abrirWhatsApp(solicitacao.telefoneContato as string)}
                    />
                  </View>
                ) : null}
              </View>
            </>
          ) : (
            <View style={estilos.cartao}>
              <Text style={estilos.secao}>Data preferida</Text>
              <Text style={estilos.valor}>
                {solicitacao.dataPreferida}, {rotuloPeriodo[solicitacao.periodo]}
              </Text>
              <Text style={estilos.apoio}>
                O profissional confirma a data ao aceitar a solicitação.
              </Text>
            </View>
          )}

          {solicitacao.status === 'AGUARDANDO' ? (
            <>
              <View style={estilos.cartao}>
                <Text style={estilos.secao}>Enviada em</Text>
                <Text style={estilos.valor}>{solicitacao.criadaEm}</Text>
                <Text style={estilos.apoio}>
                  Sem resposta, a solicitação expira sozinha e você pode enviá-la a outro
                  profissional.
                </Text>
              </View>

              <Botao
                titulo="Cancelar solicitação"
                variante="secundario"
                onPress={() => router.back()}
              />
            </>
          ) : null}

          {solicitacao.status === 'RECUSADA' ? (
            <>
              {solicitacao.motivoRecusa ? (
                <View style={estilos.cartao}>
                  <Text style={estilos.secao}>Motivo</Text>
                  <Text style={estilos.valor}>{solicitacao.motivoRecusa}</Text>
                </View>
              ) : null}

              <Botao titulo="Buscar outros profissionais" onPress={() => router.replace('/')} />
            </>
          ) : null}

          {solicitacao.status === 'EXPIRADA' ? (
            <>
              <View style={estilos.cartao}>
                <Text style={estilos.secao}>O que aconteceu</Text>
                <Text style={estilos.apoio}>
                  O profissional não respondeu no prazo, e a solicitação expirou sozinha. Isso
                  não conta como recusa.
                </Text>
              </View>

              <Botao
                titulo="Enviar novamente"
                onPress={() => router.push(`/solicitar/${solicitacao.profissionalId}`)}
              />
            </>
          ) : null}
        </ScrollView>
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
  tituloTela: {
    ...tipografia.subtitulo,
    fontWeight: '700',
    color: cor.grafite,
  },
  centralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  conteudo: {
    gap: espaco.x4,
    padding: espaco.x5,
    paddingBottom: espaco.x10,
  },
  resumo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x3,
  },
  avatar: {
    width: espaco.x12,
    height: espaco.x12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.pilula,
    backgroundColor: cor.petroleo,
  },
  iniciais: {
    ...tipografia.rotulo,
    color: cor.areia,
  },
  identificacao: {
    flex: 1,
    gap: espaco.x1,
  },
  nome: {
    ...tipografia.destaque,
    color: cor.grafite,
  },
  cartao: {
    gap: espaco.x2,
    padding: espaco.x4,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.cartao,
  },
  secao: {
    ...tipografia.apoio,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: cor.cinza,
  },
  descricao: {
    ...tipografia.corpo,
    color: cor.grafite,
  },
  valor: {
    ...tipografia.destaque,
    color: cor.grafite,
  },
  apoio: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
  acao: {
    marginTop: espaco.x2,
  },
});
