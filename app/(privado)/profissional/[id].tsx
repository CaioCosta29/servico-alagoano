import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Botao } from '@/design-system/Botao';
import { EstadoVazio } from '@/design-system/EstadoVazio';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { CRITERIOS, criterioFraco, reputacaoExibida } from '@/features/profissional/dominio';
import { acharProfissional } from '@/features/profissional/serviceProfissional';
import type { Profissional } from '@/types';

type Resultado = {
  chave: string;
  profissional: Profissional | undefined;
  erro: boolean;
};

export default function PerfilProfissional() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const margens = useSafeAreaInsets();

  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState<Resultado | null>(null);

  // Carregando é derivado: vale enquanto o resultado em mãos não for o
  // da consulta atual. Evita setState síncrono dentro do efeito.
  const chave = `${id}#${tentativa}`;
  const pronto = resultado !== null && resultado.chave === chave;
  const erro = pronto && resultado.erro;
  const profissional = pronto ? resultado.profissional : undefined;

  useEffect(() => {
    let ativo = true;

    acharProfissional(id)
      .then((encontrado) => {
        if (ativo) setResultado({ chave, profissional: encontrado, erro: false });
      })
      .catch(() => {
        if (ativo) setResultado({ chave, profissional: undefined, erro: true });
      });

    return () => {
      ativo = false;
    };
  }, [id, chave]);

  const cabecalho = (
    <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x2 }]}>
      <Pressable
        style={({ pressed }) => (pressed ? estilos.voltarPressionado : estilos.voltar)}
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Voltar">
        <Ionicons name="chevron-back" size={espaco.x6} color={cor.petroleo} />
      </Pressable>
    </View>
  );

  if (!pronto) {
    return (
      <View style={estilos.tela}>
        {cabecalho}
        <View style={estilos.centralizado}>
          <ActivityIndicator size="large" color={cor.petroleo} />
        </View>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={estilos.tela}>
        {cabecalho}
        <EstadoVazio
          icone="cloud-offline-outline"
          titulo="Não foi possível carregar o perfil"
          descricao="Verifique sua conexão e tente de novo."
          acao={{ rotulo: 'Tentar novamente', onPress: () => setTentativa((valor) => valor + 1) }}
        />
      </View>
    );
  }

  if (!profissional) {
    return (
      <View style={estilos.tela}>
        {cabecalho}
        <EstadoVazio
          icone="person-outline"
          titulo="Profissional não encontrado"
          descricao="Esse perfil não existe mais ou o link está errado."
          acao={{ rotulo: 'Voltar', onPress: () => router.back() }}
        />
      </View>
    );
  }

  const { nome, iniciais, verificado, categorias, bairrosAtendidos, criterios } = profissional;
  const reputacao = reputacaoExibida(profissional);
  const fraco = criterioFraco(profissional);

  return (
    <View style={estilos.tela}>
      {cabecalho}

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

          {reputacao.tipo === 'media' && criterios ? (
            <View style={estilos.cartao}>
              <View style={estilos.linhaNota}>
                <Text style={estilos.media}>{reputacao.media.toFixed(1).replace('.', ',')}</Text>

                <View style={estilos.estrelas}>
                  {[1, 2, 3, 4, 5].map((posicao) => (
                    <Ionicons
                      key={posicao}
                      name={posicao <= Math.round(reputacao.media) ? 'star' : 'star-outline'}
                      size={espaco.x4}
                      color={cor.grafite}
                    />
                  ))}
                </View>

                <Text style={estilos.totalAvaliacoes}>{reputacao.total} avaliações</Text>
              </View>

              <View style={estilos.divisoria} />

              {CRITERIOS.map(({ chave: criterio, rotulo }) => {
                const destacado = fraco?.chave === criterio;

                return (
                  <View key={criterio} style={estilos.linhaCriterio}>
                    <Text style={destacado ? estilos.criterioFraco : estilos.criterio}>{rotulo}</Text>

                    <View style={estilos.notaCriterio}>
                      {destacado ? (
                        <Ionicons name="alert-circle" size={espaco.x4} color={cor.erro} />
                      ) : null}
                      <Text style={destacado ? estilos.criterioFraco : estilos.criterio}>
                        {criterios[criterio].toFixed(1).replace('.', ',')}
                      </Text>
                    </View>
                  </View>
                );
              })}

              {fraco ? (
                <Text style={estilos.avisoCriterio}>
                  Destacamos o critério que ficou um ponto ou mais abaixo da média deste
                  profissional.
                </Text>
              ) : null}
            </View>
          ) : (
            <View style={estilos.cartao}>
              {reputacao.tipo === 'indicacoes' && reputacao.indicacoes > 0 ? (
                <View style={estilos.selo}>
                  <Ionicons name="people" size={espaco.x4} color={cor.grafite} />
                  <Text style={estilos.textoSelo}>Indicado por {reputacao.indicacoes} pessoas</Text>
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
  centralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
