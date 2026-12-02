import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

export type TomBadge = 'aguardando' | 'aceita' | 'recusada' | 'cancelada' | 'expirada';

type Props = {
  rotulo: string;
  tom: TomBadge;
};

export function Badge({ rotulo, tom }: Props) {
  const { fundo, icone } = aparencia[tom];

  return (
    <View style={[estilos.badge, { backgroundColor: fundo }]}>
      <Ionicons name={icone} size={espaco.x4} color={cor.grafite} />
      <Text style={estilos.texto}>{rotulo}</Text>
    </View>
  );
}

const aparencia: Record<TomBadge, { fundo: string; icone: keyof typeof Ionicons.glyphMap }> = {
  aguardando: { fundo: cor.ambar, icone: 'hourglass-outline' },
  aceita: { fundo: cor.sucessoSuave, icone: 'checkmark-circle-outline' },
  recusada: { fundo: cor.erroSuave, icone: 'close-circle-outline' },
  cancelada: { fundo: cor.cinzaSuave, icone: 'ban-outline' },
  expirada: { fundo: cor.petroleoSuave, icone: 'time-outline' },
};

const estilos = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: espaco.x2,
    paddingVertical: espaco.x1,
    paddingHorizontal: espaco.x3,
    borderRadius: raio.pilula,
  },
  texto: {
    ...tipografia.apoio,
    fontWeight: '600',
    color: cor.grafite,
  },
});
