import { StyleSheet, Text, View } from 'react-native';

import { cor, espaco, raio, tipografia } from '@/design-system/tokens';

export type TomBadge = 'aguardando' | 'sucesso' | 'erro' | 'neutro';

type Props = {
  rotulo: string;
  tom: TomBadge;
};

/**
 * Fundo areia e texto grafite em todos os tons — 15,3:1.
 * O status é indicado pela borda e pelo ponto, nunca só pela cor:
 * o rótulo em texto carrega o mesmo significado (WCAG 1.4.1).
 *
 * Não usamos a cor do status como preenchimento porque `cor.erro`
 * com texto claro por cima dá 4,41:1 e reprova no RNF-05.
 */
export function Badge({ rotulo, tom }: Props) {
  return (
    <View style={[estilos.badge, { borderColor: corDoTom[tom] }]}>
      <View style={[estilos.ponto, { backgroundColor: corDoTom[tom] }]} />
      <Text style={estilos.texto}>{rotulo}</Text>
    </View>
  );
}

const corDoTom: Record<TomBadge, string> = {
  aguardando: cor.ambar,
  sucesso: cor.sucesso,
  erro: cor.erro,
  neutro: cor.cinza,
};

const estilos = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: espaco.x2,
    paddingVertical: espaco.x1,
    paddingHorizontal: espaco.x3,
    backgroundColor: cor.areia,
    borderWidth: 1,
    borderRadius: raio.pilula,
  },
  ponto: {
    width: espaco.x2,
    height: espaco.x2,
    borderRadius: raio.pilula,
  },
  texto: {
    ...tipografia.apoio,
    fontWeight: '600',
    color: cor.grafite,
  },
});
