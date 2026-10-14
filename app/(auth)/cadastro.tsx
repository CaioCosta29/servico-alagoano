import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/design-system/Botao';
import { CampoTexto } from '@/design-system/CampoTexto';
import { FundoAutenticacao } from '@/features/autenticacao/FundoAutenticacao';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { useSessao } from '@/features/autenticacao/SessaoContext';
import { cadastroSchema, CadastroSchema } from '@/features/autenticacao/schema';

export default function Cadastro() {
  const { entrar } = useSessao();

  const {control, handleSubmit, formState: { isSubmitting }} = useForm<CadastroSchema>({
    resolver: zodResolver(cadastroSchema),
    mode: 'onBlur',
    defaultValues: { nome: '', email: '', senha: '', confirmarSenha: '' },
  });

  const irParaLogin = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/login');
  };

  // Mock: cria a conta e já entra. Trocar pela chamada à API na AV2.
  const onSubmit = (data: CadastroSchema) => {
    console.log(data);
    entrar();
    router.replace('/');
  };

  return (
    <FundoAutenticacao>
      <Text style={estilos.titulo}>Criar conta</Text>
      <Text style={estilos.subtitulo}>
        Leva menos de um minuto. Depois você decide se também quer oferecer serviços.
      </Text>

      <CampoTexto
        control={control}
        name="nome"
        rotulo="Nome completo"
        autoCapitalize="words"
        autoComplete="name"
      />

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
        autoComplete="new-password"
        secureTextEntry
      />

      <CampoTexto
        control={control}
        name="confirmarSenha"
        rotulo="Confirmação da senha"
        autoCapitalize="none"
        autoComplete="new-password"
        secureTextEntry
      />

      <Botao titulo="Criar conta" onPress={handleSubmit(onSubmit)} desabilitado={isSubmitting} />

      <View style={estilos.rodape}>
        <Text style={estilos.textoRodape}>Já tem uma conta?</Text>

        <Pressable
          style={({ pressed }) => (pressed ? estilos.linkPressionado : estilos.link)}
          onPress={irParaLogin}
          accessibilityRole="link">
          <Text style={estilos.textoLink}>Entrar</Text>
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
