import Ionicons from '@expo/vector-icons/Ionicons';
import { zodResolver } from '@hookform/resolvers/zod';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Botao } from '@/design-system/Botao';
import { CampoTexto } from '@/design-system/CampoTexto';
import { Chip } from '@/design-system/Chip';
import { EstadoVazio } from '@/design-system/EstadoVazio';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { useConexao } from '@/features/rede/useConexao';
import { HORAS_ATE_EXPIRAR } from '@/features/solicitacao/dominio';
import { solicitacaoSchema, type SolicitacaoSchema } from '@/features/solicitacao/schema';
import { criarSolicitacao } from '@/features/solicitacao/serviceSolicitacao';
import { acharProfissional } from '@/features/profissional/serviceProfissional';
import type { NivelUrgencia, Periodo, Profissional } from '@/types';

const opcoesUrgencia: { valor: NivelUrgencia; rotulo: string }[] = [
  { valor: 'SEM_PRESSA', rotulo: 'Sem pressa' },
  { valor: 'ESTA_SEMANA', rotulo: 'Esta semana' },
  { valor: 'AGORA', rotulo: 'Agora' },
];

const opcoesPeriodo: { valor: Periodo; rotulo: string }[] = [
  { valor: 'MANHA', rotulo: 'Manhã' },
  { valor: 'TARDE', rotulo: 'Tarde' },
  { valor: 'NOITE', rotulo: 'Noite' },
];

/** Insere as barras conforme a pessoa digita: 23102026 vira 23/10/2026. */
function mascaraData(valor: string): string {
  const digitos = valor.replace(/\D/g, '').slice(0, 8);

  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;

  return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
}

function CabecalhoTela({ titulo }: { titulo: string }) {
  const margens = useSafeAreaInsets();

  return (
    <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x2 }]}>
      <Pressable
        style={({ pressed }) => (pressed ? estilos.voltarPressionado : estilos.voltar)}
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Voltar">
        <Ionicons name="chevron-back" size={espaco.x6} color={cor.petroleo} />
      </Pressable>
      <Text style={estilos.tituloTela}>{titulo}</Text>
    </View>
  );
}

type Resultado = {
  chave: string;
  profissional: Profissional | undefined;
  erro: boolean;
};

/**
 * Carrega o profissional e só então monta o formulário: o useForm
 * precisa do defaultValues já na criação, e a categoria inicial
 * depende de quem foi carregado.
 */
export default function NovaSolicitacao() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState<Resultado | null>(null);

  const chave = `${id}#${tentativa}`;
  const pronto = resultado !== null && resultado.chave === chave;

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

  if (!pronto) {
    return (
      <View style={estilos.tela}>
        <CabecalhoTela titulo="Nova solicitação" />
        <View style={estilos.centralizado}>
          <ActivityIndicator size="large" color={cor.petroleo} />
        </View>
      </View>
    );
  }

  if (resultado.erro) {
    return (
      <View style={estilos.tela}>
        <CabecalhoTela titulo="Nova solicitação" />
        <EstadoVazio
          icone="cloud-offline-outline"
          titulo="Não foi possível carregar o profissional"
          descricao="Verifique sua conexão e tente de novo."
          acao={{ rotulo: 'Tentar novamente', onPress: () => setTentativa((valor) => valor + 1) }}
        />
      </View>
    );
  }

  if (!resultado.profissional) {
    return (
      <View style={estilos.tela}>
        <CabecalhoTela titulo="Nova solicitação" />
        <EstadoVazio
          icone="person-outline"
          titulo="Profissional não encontrado"
          descricao="Esse perfil não existe mais ou o link está errado."
          acao={{ rotulo: 'Voltar', onPress: () => router.back() }}
        />
      </View>
    );
  }

  return <FormularioSolicitacao profissional={resultado.profissional} />;
}

function FormularioSolicitacao({ profissional }: { profissional: Profissional }) {
  const [enviada, setEnviada] = useState(false);
  const { conectado } = useConexao();

  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<SolicitacaoSchema>({
    resolver: zodResolver(solicitacaoSchema),
    mode: 'onBlur',
    defaultValues: {
      categoriaSlug: profissional.categorias[0]?.slug ?? '',
      descricao: '',
      urgencia: 'ESTA_SEMANA',
      dataPreferida: '',
      periodo: 'MANHA',
    },
  });

  const onSubmit = async (dados: SolicitacaoSchema) => {
    try {
      await criarSolicitacao(profissional, dados);
      setEnviada(true);
    } catch {
      setError('root', { message: 'Não foi possível enviar. Tente de novo.' });
    }
  };

  if (enviada) {
    return (
      <View style={estilos.tela}>
        <View style={estilos.confirmacao}>
          <View style={estilos.selo}>
            <Ionicons name="checkmark" size={espaco.x8} color={cor.areia} />
          </View>

          <Text style={estilos.tituloConfirmacao}>Solicitação enviada</Text>
          <Text style={estilos.apoioConfirmacao}>
            Seu pedido para {profissional.nome} foi registrado. Sem resposta em{' '}
            {HORAS_ATE_EXPIRAR} horas, ele expira.
          </Text>

          <View style={estilos.acoesConfirmacao}>
            <Botao
              titulo="Ver minhas solicitações"
              onPress={() => router.replace('/solicitacoes')}
            />
            <Botao
              titulo="Voltar para a busca"
              variante="secundario"
              onPress={() => router.replace('/')}
            />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={estilos.tela}>
      <CabecalhoTela titulo="Nova solicitação" />

      <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
        <View style={estilos.resumo}>
          <View style={estilos.avatar}>
            <Text style={estilos.iniciais}>{profissional.iniciais}</Text>
          </View>

          <View style={estilos.identificacao}>
            <Text style={estilos.nome}>{profissional.nome}</Text>
            <Text style={estilos.categoriaResumo}>
              {profissional.categorias.map((categoria) => categoria.nome).join(' · ')}
            </Text>
          </View>
        </View>

        {profissional.categorias.length > 1 ? (
          <Controller
            control={control}
            name="categoriaSlug"
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <View style={estilos.grupo}>
                <Text style={estilos.rotulo}>Qual serviço você precisa?</Text>

                <View style={estilos.opcoes}>
                  {profissional.categorias.map((categoria) => (
                    <Chip
                      key={categoria.slug}
                      rotulo={categoria.nome}
                      selecionado={categoria.slug === value}
                      onPress={() => onChange(categoria.slug)}
                    />
                  ))}
                </View>

                {error ? <Text style={estilos.erro}>{error.message}</Text> : null}
              </View>
            )}
          />
        ) : null}

        <CampoTexto
          control={control}
          name="descricao"
          rotulo="O que você precisa?"
          multilinha
          placeholder="Ex.: o chuveiro da suíte parou de esquentar e o disjuntor não desarma."
          placeholderTextColor={cor.cinza}
        />

        <Controller
          control={control}
          name="urgencia"
          render={({ field: { onChange, value } }) => (
            <View style={estilos.grupo}>
              <Text style={estilos.rotulo}>Qual a urgência?</Text>

              <View style={estilos.opcoes}>
                {opcoesUrgencia.map((opcao) => (
                  <Chip
                    key={opcao.valor}
                    rotulo={opcao.rotulo}
                    selecionado={opcao.valor === value}
                    onPress={() => onChange(opcao.valor)}
                  />
                ))}
              </View>
            </View>
          )}
        />

        <CampoTexto
          control={control}
          name="dataPreferida"
          rotulo="Quando você prefere?"
          placeholder="DD/MM/AAAA"
          placeholderTextColor={cor.cinza}
          inputMode="numeric"
          maxLength={10}
          formatar={mascaraData}
        />

        <Controller
          control={control}
          name="periodo"
          render={({ field: { onChange, value } }) => (
            <View style={estilos.grupo}>
              <Text style={estilos.rotulo}>Em qual período?</Text>

              <View style={estilos.opcoes}>
                {opcoesPeriodo.map((opcao) => (
                  <Chip
                    key={opcao.valor}
                    rotulo={opcao.rotulo}
                    selecionado={opcao.valor === value}
                    onPress={() => onChange(opcao.valor)}
                  />
                ))}
              </View>
            </View>
          )}
        />

        <Text style={estilos.auxiliar}>
          O profissional confirma a data ao aceitar a solicitação.
        </Text>

        {!conectado ? (
          <Text style={estilos.erro}>Sem conexão. O envio só funciona online.</Text>
        ) : null}

        {errors.root ? (
          <Text style={estilos.erro} accessibilityRole="alert">
            {errors.root.message}
          </Text>
        ) : null}

        <Botao
          titulo={isSubmitting ? 'Enviando…' : 'Enviar solicitação'}
          onPress={handleSubmit(onSubmit)}
          desabilitado={isSubmitting || !conectado}
        />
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
    padding: espaco.x4,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.cartao,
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
  categoriaResumo: {
    ...tipografia.rotulo,
    fontWeight: '400',
    color: cor.cinza,
  },
  grupo: {
    gap: espaco.x2,
  },
  rotulo: {
    ...tipografia.rotulo,
    color: cor.grafite,
  },
  opcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaco.x2,
  },
  erro: {
    ...tipografia.apoio,
    color: cor.erro,
  },
  auxiliar: {
    ...tipografia.apoio,
    color: cor.cinza,
  },
  confirmacao: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x3,
    paddingHorizontal: espaco.x6,
  },
  selo: {
    width: espaco.x16,
    height: espaco.x16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: espaco.x2,
    borderRadius: raio.pilula,
    backgroundColor: cor.sucesso,
  },
  tituloConfirmacao: {
    ...tipografia.subtitulo,
    fontWeight: '700',
    color: cor.grafite,
    textAlign: 'center',
  },
  apoioConfirmacao: {
    ...tipografia.corpo,
    color: cor.cinza,
    textAlign: 'center',
  },
  acoesConfirmacao: {
    width: '100%',
    maxWidth: 320,
    marginTop: espaco.x2,
  },
});
