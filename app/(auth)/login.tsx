import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/design-system/Botao';
import { CampoTexto } from '@/design-system/CampoTexto';
import { FundoAutenticacao } from '@/features/autenticacao/FundoAutenticacao';
import { cor, espaco, tipografia } from '@/design-system/tokens';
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
        <Text style={estilos.textoRodape}>Ainda não tem conta? </Text>
        <Link href="/cadastro" style={estilos.link}>
          Criar conta
        </Link>
      </View>
    </FundoAutenticacao>
  );
}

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
    marginTop: espaco.x8,
  },
  textoRodape: {
    ...tipografia.corpo,
    color: cor.cinza,
  },
  link: {
    ...tipografia.rotulo,
    fontSize: tipografia.corpo.fontSize,
    color: cor.petroleo,
  },
});
