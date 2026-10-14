import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/design-system/Botao';
import { CampoTexto } from '@/design-system/CampoTexto';
import { FundoAutenticacao } from '@/features/autenticacao/FundoAutenticacao';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { useSessao } from '@/features/autenticacao/SessaoContext';
import { loginSchema, LoginSchema } from '@/features/autenticacao/schema';

export default function Login() {
  const { entrar } = useSessao();

  const {control, handleSubmit, formState: { isSubmitting }} = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    defaultValues: { email: '', senha: '' },
  });

  const onSubmit = (data: LoginSchema) => {
    console.log(data);
    entrar();
    router.replace('/');
  };

  return (
    <FundoAutenticacao>
      <Text style={estilos.titulo}>Entrar</Text>
      <Text style={estilos.subtitulo}>
        Acesse sua conta para encontrar profissionais perto de você.
      </Text>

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
