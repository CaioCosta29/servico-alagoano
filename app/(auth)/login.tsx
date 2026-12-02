import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/design-system/Botao';
import { CampoTexto } from '@/design-system/CampoTexto';
import { FundoAutenticacao } from '@/features/autenticacao/FundoAutenticacao';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { entrar } from '@/features/autenticacao/serviceAutenticacao';
import { useSessao } from '@/features/autenticacao/SessaoContext';
import { loginSchema, LoginSchema } from '@/features/autenticacao/schema';

export default function Login() {
  const { aviso } = useSessao();
  const {control, handleSubmit, setError, formState: { isSubmitting, errors }} = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    defaultValues: { email: '', senha: '' },
  });

  // Só navega se o Firebase aceitar; senão fica na tela com o motivo.
  const onSubmit = async ({ email, senha }: LoginSchema) => {
    try {
      await entrar(email, senha);
      router.replace('/');
    } catch (erro) {
      setError('root', { message: (erro as Error).message });
    }
  };

  return (
    <FundoAutenticacao>
      <Text style={estilos.titulo}>Entrar</Text>
      <Text style={estilos.subtitulo}>
        Acesse sua conta para encontrar profissionais perto de você.
      </Text>

      {aviso ? (
        <Text style={estilos.aviso} accessibilityRole="alert">
          {aviso}
        </Text>
      ) : null}

      <CampoTexto
        control={control}
        name="email"
        rotulo="E-mail"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        inputMode="email"
      />

      <CampoTexto
        control={control}
        name="senha"
        rotulo="Senha"
        autoCapitalize="none"
        autoComplete="current-password"
        secureTextEntry
      />

      {errors.root ? (
        <Text style={estilos.erro} accessibilityRole="alert">
          {errors.root.message}
        </Text>
      ) : null}

      <Botao titulo="Entrar" onPress={handleSubmit(onSubmit)} desabilitado={isSubmitting} />

      <View style={estilos.rodape}>
        <Text style={estilos.textoRodape}>Ainda não tem conta?</Text>

        <Pressable
          style={({ pressed }) => (pressed ? estilos.linkPressionado : estilos.link)}
          onPress={() => router.push('/cadastro')}
          accessibilityRole="link">
          <Text style={estilos.textoLink}>Criar conta</Text>
        </Pressable>
      </View>
    </FundoAutenticacao>
  );
}

const link = {
  minHeight: alvoToque,
  minWidth: alvoToque,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: espaco.x3,
  borderRadius: raio.medio,
} as const;

const estilos = StyleSheet.create({
  aviso: {
    ...tipografia.rotulo,
    color: cor.grafite,
    padding: espaco.x3,
    marginBottom: espaco.x4,
    borderWidth: 1,
    borderColor: cor.sucesso,
    borderRadius: raio.medio,
  },
  erro: {
    ...tipografia.apoio,
    color: cor.erro,
  },
  titulo: {
    ...tipografia.titulo,
    color: cor.grafite,
  },
  subtitulo: {
    ...tipografia.corpo,
    color: cor.cinza,
    marginTop: espaco.x2,
    marginBottom: espaco.x8,
  },
  rodape: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x1,
    marginTop: espaco.x6,
  },
  textoRodape: {
    ...tipografia.corpo,
    color: cor.cinza,
  },
  link,
  linkPressionado: {
    ...link,
    backgroundColor: cor.areia,
  },
  textoLink: {
    ...tipografia.botao,
    color: cor.petroleo,
  },
});
