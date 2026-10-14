import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chip } from '@/design-system/Chip';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { ProfissionalCard } from '@/features/profissional/ProfissionalCard';
import { bairros } from '@/mocks/bairros';
import { acharCategoria } from '@/mocks/categorias';
import { profissionais } from '@/mocks/profissionais';
import type { NivelUrgencia } from '@/types';

const urgencias: { valor: NivelUrgencia; rotulo: string }[] = [
  { valor: 'SEM_PRESSA', rotulo: 'Sem pressa' },
  { valor: 'ESTA_SEMANA', rotulo: 'Esta semana' },
  { valor: 'AGORA', rotulo: 'Agora' },
];

export default function Busca() {
  const { categoria: slug } = useLocalSearchParams<{ categoria: string }>();
  const margens = useSafeAreaInsets();

  const categoria = acharCategoria(slug);
  const [bairroSelecionado, setBairroSelecionado] = useState(bairros[0].id);
  const [urgenciaSelecionada, setUrgenciaSelecionada] = useState<NivelUrgencia>('ESTA_SEMANA');

  const bairro = bairros.find((item) => item.id === bairroSelecionado);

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
          <Text style={estilos.nomeCategoria}>{categoria?.nome ?? 'Busca'}</Text>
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

      <ScrollView
        contentContainerStyle={[estilos.lista, { paddingBottom: margens.bottom + espaco.x8 }]}
        showsVerticalScrollIndicator={false}>
        <Text style={estilos.resumo}>
          {profissionais.length} profissionais em {bairro?.nome}
        </Text>

        {profissionais.map((profissional) => (
          <ProfissionalCard key={profissional.id} profissional={profissional} />
        ))}
      </ScrollView>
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
  lista: {
    gap: espaco.x3,
    padding: espaco.x4,
  },
  resumo: {
    ...tipografia.apoio,
    color: cor.cinza,
  },
});
