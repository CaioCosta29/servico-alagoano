import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';
import type { Profissional } from '@/types';

type Props = {
  profissional: Profissional;
  onPress?: () => void;
};

export function ProfissionalCard({ profissional, onPress }: Props) {
  const {
    nome,
    iniciais,
    categoriaNome,
    bairroNome,
    verificado,
    precoBase,
    avaliacao,
    indicacoes,
  } = profissional;

  return (
    <Pressable
      style={({ pressed }) => (pressed ? estilos.cartaoPressionado : estilos.cartao)}
      onPress={onPress}
      accessibilityRole="button">
      <View style={estilos.topo}>
        <View style={estilos.avatar}>
          <Text style={estilos.iniciais}>{iniciais}</Text>
        </View>

        <View style={estilos.identificacao}>
          <View style={estilos.linhaNome}>
            <Text style={estilos.nome}>{nome}</Text>
            {verificado ? (
              <>
                <Ionicons name="shield-checkmark" size={16} color={cor.sucesso} />
                <Text style={estilos.verificado}>Verificado</Text>
              </>
            ) : null}
          </View>

          <Text style={estilos.subtitulo}>
            {categoriaNome} · {bairroNome}
          </Text>

          {avaliacao ? (
            <View style={estilos.linhaNota}>
              <Ionicons name="star" size={14} color={cor.grafite} />
              <Text style={estilos.nota}>{avaliacao.media.toFixed(1).replace('.', ',')}</Text>
              <Text style={estilos.totalAvaliacoes}>· {avaliacao.total} avaliações</Text>
            </View>
          ) : null}

          {indicacoes ? (
            <View style={estilos.selo}>
              <Ionicons name="people" size={14} color={cor.grafite} />
              <Text style={estilos.textoSelo}>Indicado por {indicacoes} pessoas</Text>
            </View>
          ) : null}
        </View>
      </View>

      {avaliacao?.criterioFraco ? (
        <View style={estilos.alerta}>
          <Ionicons name="time-outline" size={16} color={cor.cinza} />
          <Text style={estilos.textoAlerta}>{avaliacao.criterioFraco}</Text>
        </View>
      ) : null}

      <View style={estilos.divisoria} />

      <View style={estilos.rodape}>
        <View>
          <Text style={estilos.rotuloPreco}>A partir de</Text>
          <Text style={estilos.preco}>R$ {precoBase}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={cor.cinza} />
      </View>
    </Pressable>
  );
}

const cartao = {
  gap: espaco.x3,
  padding: espaco.x4,
  backgroundColor: cor.painel,
  borderWidth: 1,
  borderColor: cor.bordaCampo,
  borderRadius: raio.cartao,
} as const;

const estilos = StyleSheet.create({
  cartao,
  cartaoPressionado: {
    ...cartao,
    borderColor: cor.petroleo,
  },
  topo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: espaco.x3,
  },
  avatar: {
    width: espaco.x14,
    height: espaco.x14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.pilula,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    backgroundColor: cor.areia,
  },
  iniciais: {
    ...tipografia.destaque,
    color: cor.cinza,
  },
  identificacao: {
    flex: 1,
    gap: espaco.x1,
  },
  linhaNome: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: espaco.x2,
  },
  nome: {
    ...tipografia.destaque,
    color: cor.grafite,
  },
  verificado: {
    ...tipografia.apoio,
    fontWeight: '600',
    color: cor.sucesso,
  },
  subtitulo: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
  linhaNota: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x2,
    paddingTop: espaco.x1,
  },
  nota: {
    ...tipografia.rotulo,
    color: cor.grafite,
  },
  totalAvaliacoes: {
    ...tipografia.rotulo,
    fontWeight: '400',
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
    ...tipografia.apoio,
    fontWeight: '600',
    color: cor.grafite,
  },
  alerta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x2,
    paddingVertical: espaco.x2,
    paddingHorizontal: espaco.x3,
    backgroundColor: cor.areia,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.medio,
  },
  textoAlerta: {
    ...tipografia.apoio,
    color: cor.cinza,
  },
  divisoria: {
    height: 1,
    backgroundColor: cor.bordaCampo,
  },
  rodape: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaco.x3,
  },
  rotuloPreco: {
    ...tipografia.apoio,
    color: cor.cinza,
  },
  preco: {
    ...tipografia.destaque,
    fontWeight: '700',
    color: cor.grafite,
  },
});
