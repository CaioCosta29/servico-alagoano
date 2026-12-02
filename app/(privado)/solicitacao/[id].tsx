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
import { iniciais } from '@/features/profissional/dominio';
import {
  contatoVisivel,
  formatarData,
  podeCancelar,
  podeExcluir,
  statusEfetivo,
} from '@/features/solicitacao/dominio';
import {
  cancelarSolicitacao,
  excluirSolicitacao,
  observarSolicitacao,
} from '@/features/solicitacao/serviceSolicitacao';
import type { Periodo, Solicitacao, StatusEfetivo } from '@/types';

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

const rotuloPeriodo: Record<Periodo, string> = {
  MANHA: 'pela manhã',
  TARDE: 'à tarde',
  NOITE: 'à noite',
};

type Resultado = { chave: string; solicitacao: Solicitacao | null; erro: boolean };

export default function DetalheSolicitacao() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const margens = useSafeAreaInsets();

  // Reavalia a expiração (RN-06) enquanto a tela está aberta.
  const [agora, setAgora] = useState(() => new Date());

  useEffect(() => {
    const relogio = setInterval(() => setAgora(new Date()), 60_000);
    return () => clearInterval(relogio);
  }, []);

  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [falhaNaAcao, setFalhaNaAcao] = useState<string | null>(null);

  const chave = `${id}#${tentativa}`;
  const pronto = resultado !== null && resultado.chave === chave;
  const solicitacao = pronto ? resultado.solicitacao : null;

  useEffect(
    () =>
      observarSolicitacao(
        id,
        (atual) => {
          setAgora(new Date());
          setResultado({ chave, solicitacao: atual, erro: false });
        },
        () => setResultado({ chave, solicitacao: null, erro: true }),
      ),
    [id, chave],
  );

  const cancelar = async (atual: Solicitacao) => {
    setOcupado(true);
    setFalhaNaAcao(null);

    try {
      await cancelarSolicitacao(atual);
    } catch {
      setFalhaNaAcao('Não foi possível cancelar. Tente de novo.');
    } finally {
      setOcupado(false);
    }
  };

  const excluir = async (atual: Solicitacao) => {
    setOcupado(true);
    setFalhaNaAcao(null);

    try {
      await excluirSolicitacao(atual);
      router.replace('/solicitacoes');
    } catch {
      setFalhaNaAcao('Não foi possível excluir. Tente de novo.');
      setOcupado(false);
    }
  };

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

      {!pronto ? (
        <View style={estilos.centralizado}>
          <ActivityIndicator size="large" color={cor.petroleo} />
        </View>
      ) : resultado.erro ? (
        <EstadoVazio
          icone="cloud-offline-outline"
          titulo="Não foi possível carregar a solicitação"
          descricao="Verifique sua conexão e tente de novo."
          acao={{ rotulo: 'Tentar novamente', onPress: () => setTentativa((valor) => valor + 1) }}
        />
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
              <Text style={estilos.iniciais}>{iniciais(solicitacao.profissionalNome)}</Text>
            </View>

            <View style={estilos.identificacao}>
              <Text style={estilos.nome}>{solicitacao.profissionalNome}</Text>
              <Text style={estilos.apoio}>{solicitacao.categoriaNome}</Text>
            </View>
          </View>

          <Badge
            rotulo={rotuloStatus[statusEfetivo(solicitacao, agora)]}
            tom={tomStatus[statusEfetivo(solicitacao, agora)]}
          />

          <View style={estilos.cartao}>
            <Text style={estilos.secao}>O que você pediu</Text>
            <Text style={estilos.descricao}>{solicitacao.descricao}</Text>
          </View>

          <View style={estilos.cartao}>
            <Text style={estilos.secao}>Data preferida</Text>
            <Text style={estilos.valor}>
              {solicitacao.dataPreferida}, {rotuloPeriodo[solicitacao.periodo]}
            </Text>
            <Text style={estilos.apoio}>Enviada em {formatarData(solicitacao.criadaEm)}.</Text>
          </View>

          {contatoVisivel(solicitacao) && solicitacao.contatoProfissional ? (
            <View style={estilos.cartao}>
              <Text style={estilos.secao}>Contato</Text>
              <Text style={estilos.valor}>{solicitacao.contatoProfissional}</Text>
              <Text style={estilos.apoio}>
                O contato foi liberado para os dois lados depois do aceite.
              </Text>
              <View style={estilos.acao}>
                <Botao
                  titulo="Abrir no WhatsApp"
                  onPress={() => abrirWhatsApp(solicitacao.contatoProfissional as string)}
                />
              </View>
            </View>
          ) : null}

          {statusEfetivo(solicitacao, agora) === 'AGUARDANDO' ? (
            <Text style={estilos.apoio}>
              Sem resposta até {formatarData(solicitacao.expiraEm)}, a solicitação expira sozinha.
            </Text>
          ) : null}

          {statusEfetivo(solicitacao, agora) === 'EXPIRADA' ? (
            <>
              <Text style={estilos.apoio}>
                O profissional não respondeu no prazo. Isso não conta como recusa.
              </Text>
              <Botao
                titulo="Enviar novamente"
                onPress={() => router.push(`/solicitar/${solicitacao.profissionalId}`)}
              />
            </>
          ) : null}

          {statusEfetivo(solicitacao, agora) === 'RECUSADA' ? (
            <Botao titulo="Buscar outros profissionais" onPress={() => router.replace('/')} />
          ) : null}

          {falhaNaAcao ? (
            <Text style={estilos.falha} accessibilityRole="alert">
              {falhaNaAcao}
            </Text>
          ) : null}

          {podeCancelar(solicitacao, agora) ? (
            <Botao
              titulo="Cancelar solicitação"
              variante="secundario"
              desabilitado={ocupado}
              onPress={() => cancelar(solicitacao)}
            />
          ) : null}

          {podeExcluir(solicitacao, agora) && !confirmandoExclusao ? (
            <Botao
              titulo="Excluir"
              variante="secundario"
              onPress={() => setConfirmandoExclusao(true)}
            />
          ) : null}

          {podeExcluir(solicitacao, agora) && confirmandoExclusao ? (
            <View style={estilos.cartao}>
              <Text style={estilos.valor}>Excluir esta solicitação?</Text>
              <Text style={estilos.apoio}>Não dá para desfazer.</Text>
              <Botao
                titulo="Sim, excluir"
                desabilitado={ocupado}
                onPress={() => excluir(solicitacao)}
              />
              <Botao
                titulo="Manter"
                variante="secundario"
                onPress={() => setConfirmandoExclusao(false)}
              />
            </View>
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
  falha: {
    ...tipografia.apoio,
    color: cor.erro,
  },
  acao: {
    marginTop: espaco.x2,
  },
});
