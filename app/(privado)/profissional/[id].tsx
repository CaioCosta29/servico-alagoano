import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Botao } from '@/design-system/Botao';
import { EstadoVazio } from '@/design-system/EstadoVazio';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { acharProfissional, exibeMedia, listarCriterios } from '@/mocks/profissionais';

export default function PerfilProfissional() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const margens = useSafeAreaInsets();

  const profissional = acharProfissional(id);

  if (!profissional) {
    return (
      <View style={estilos.tela}>
        <EstadoVazio
          icone="person-outline"
          titulo="Profissional não encontrado"
          descricao="Esse perfil não existe mais ou o link está errado."
          acao={{ rotulo: 'Voltar', onPress: () => router.back() }}
        />
      </View>
    );
  }

  const { nome, iniciais, verificado, avaliacao, indicacoes, categorias, bairrosAtendidos } =
    profissional;
  const comMedia = exibeMedia(profissional);
  const criterios = avaliacao ? listarCriterios(avaliacao) : [];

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
      </View>

      <ScrollView contentContainerStyle={estilos.conteudo} showsVerticalScrollIndicator={false}>
        <View style={estilos.identificacao}>
          <View style={estilos.avatar}>
            <Text style={estilos.iniciais}>{iniciais}</Text>
          </View>

          <Text style={estilos.nome}>{nome}</Text>

          {verificado ? (
            <View style={estilos.linhaVerificado}>
              <Ionicons name="shield-checkmark" size={espaco.x5} color={cor.sucesso} />
              <Text style={estilos.verificado}>Verificado</Text>
            </View>
          ) : null}
        </View>

        <View style={estilos.bloco}>
          <Text style={estilos.secao}>Reputação</Text>

          {comMedia && avaliacao ? (
            <View style={estilos.cartao}>
              <View style={estilos.linhaNota}>
                <Text style={estilos.media}>{avaliacao.media.toFixed(1).replace('.', ',')}</Text>

                <View style={estilos.estrelas}>
                  {[1, 2, 3, 4, 5].map((posicao) => (
                    <Ionicons
                      key={posicao}
                      name={posicao <= Math.round(avaliacao.media) ? 'star' : 'star-outline'}
                      size={espaco.x4}
                      color={cor.grafite}
                    />
                  ))}
                </View>

                <Text style={estilos.totalAvaliacoes}>{avaliacao.total} avaliações</Text>
              </View>

              <View style={estilos.divisoria} />

              {criterios.map((criterio) => (
                <View key={criterio.chave} style={estilos.linhaCriterio}>
                  <Text style={criterio.fraco ? estilos.criterioFraco : estilos.criterio}>
                    {criterio.rotulo}
                  </Text>

                  <View style={estilos.notaCriterio}>
                    {criterio.fraco ? (
                      <Ionicons name="alert-circle" size={espaco.x4} color={cor.erro} />
                    ) : null}
                    <Text style={criterio.fraco ? estilos.criterioFraco : estilos.criterio}>
                      {criterio.nota.toFixed(1).replace('.', ',')}
                    </Text>
                  </View>
                </View>
              ))}

              {criterios.some((criterio) => criterio.fraco) ? (
                <Text style={estilos.avisoCriterio}>
                  Destacamos o critério que ficou um ponto ou mais abaixo da média deste
                  profissional.
                </Text>
              ) : null}
            </View>
          ) : (
            <View style={estilos.cartao}>
              {indicacoes ? (
                <View style={estilos.selo}>
                  <Ionicons name="people" size={espaco.x4} color={cor.grafite} />
                  <Text style={estilos.textoSelo}>Indicado por {indicacoes} pessoas</Text>
                </View>
              ) : null}

              <Text style={estilos.apoio}>
                Ainda não recebeu avaliações suficientes para exibir uma média.
              </Text>
            </View>
          )}
        </View>

        <View style={estilos.bloco}>
          <Text style={estilos.secao}>O que ele faz</Text>

          {categorias.map((categoria) => (
            <View key={categoria.slug} style={estilos.cartao}>
              <Text style={estilos.nomeCategoria}>{categoria.nome}</Text>
              <Text style={estilos.descricao}>{categoria.descricao}</Text>
              <Text style={estilos.preco}>A partir de R$ {categoria.precoBase}</Text>
            </View>
          ))}
        </View>

        <View style={estilos.bloco}>
          <Text style={estilos.secao}>Atende em</Text>
          <Text style={estilos.bairros}>{bairrosAtendidos.join(', ')}</Text>
        </View>
      </ScrollView>

      <View style={[estilos.rodape, { paddingBottom: margens.bottom + espaco.x4 }]}>
        <Botao
          titulo="Solicitar serviço"
          onPress={() => router.push(`/solicitar/${profissional.id}`)}
        />
      </View>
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

const cartao = {
  gap: espaco.x2,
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
    paddingHorizontal: espaco.x3,
  },
  voltar,
  voltarPressionado: {
    ...voltar,
    backgroundColor: cor.painel,
  },
  conteudo: {
    gap: espaco.x6,
    paddingHorizontal: espaco.x5,
    paddingBottom: espaco.x8,
  },
  identificacao: {
    alignItems: 'center',
    gap: espaco.x2,
  },
  avatar: {
    width: espaco.x20,
    height: espaco.x20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.pilula,
    backgroundColor: cor.petroleo,
  },
  iniciais: {
    ...tipografia.titulo,
    color: cor.areia,
  },
  nome: {
    ...tipografia.subtitulo,
    fontWeight: '700',
    color: cor.grafite,
    textAlign: 'center',
  },
  linhaVerificado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x2,
  },
  verificado: {
    ...tipografia.rotulo,
    color: cor.sucesso,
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
  cartao,
  linhaNota: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x2,
  },
  media: {
    ...tipografia.subtitulo,
    fontWeight: '700',
    color: cor.grafite,
  },
  estrelas: {
    flexDirection: 'row',
  },
  totalAvaliacoes: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
  divisoria: {
    height: 1,
    marginVertical: espaco.x1,
    backgroundColor: cor.bordaCampo,
  },
  linhaCriterio: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaco.x3,
  },
  criterio: {
    ...tipografia.corpo,
    color: cor.grafite,
  },
  criterioFraco: {
    ...tipografia.corpo,
    fontWeight: '600',
    color: cor.erro,
  },
  notaCriterio: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x2,
  },
  avisoCriterio: {
    ...tipografia.apoio,
    color: cor.cinza,
  },
  selo: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: espaco.x2,
    paddingVertical: espaco.x2,
    paddingHorizontal: espaco.x3,
    borderRadius: raio.medio,
    backgroundColor: cor.ambar,
  },
  textoSelo: {
    ...tipografia.rotulo,
    color: cor.grafite,
  },
  apoio: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
  nomeCategoria: {
    ...tipografia.destaque,
    color: cor.grafite,
  },
  descricao: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
  preco: {
    ...tipografia.destaque,
    fontWeight: '700',
    color: cor.grafite,
  },
  bairros: {
    ...tipografia.corpo,
    color: cor.grafite,
  },
  rodape: {
    paddingHorizontal: espaco.x5,
    paddingTop: espaco.x3,
    backgroundColor: cor.painel,
    borderTopWidth: 1,
    borderTopColor: cor.bordaCampo,
  },
});
