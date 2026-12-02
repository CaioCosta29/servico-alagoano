import Ionicons from '@expo/vector-icons/Ionicons';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/design-system/Botao';
import { CampoTexto } from '@/design-system/CampoTexto';
import { FundoAutenticacao } from '@/features/autenticacao/FundoAutenticacao';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { cadastrar } from '@/features/autenticacao/serviceAutenticacao';
import { cadastroSchema, CadastroSchema } from '@/features/autenticacao/schema';

export default function Cadastro() {
  const [concluido, setConcluido] = useState(false);

  const {control, handleSubmit, setError, formState: { isSubmitting, errors }} = useForm<CadastroSchema>({
    resolver: zodResolver(cadastroSchema),
    mode: 'onBlur',
    defaultValues: { nome: '', email: '', senha: '', confirmarSenha: '', aceitouTermos: false },
  });

  const irParaLogin = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/login');
  };

  // A confirmação só aparece depois que o Firebase cria a conta.
  const onSubmit = async ({ nome, email, senha }: CadastroSchema) => {
    try {
      await cadastrar(nome, email, senha);
      setConcluido(true);
    } catch (erro) {
      setError('root', { message: (erro as Error).message });
    }
  };

  const continuar = () => router.replace('/');

  if (concluido) {
    return (
      <FundoAutenticacao>
        <View style={estilos.sucesso}>
          <View style={estilos.selo}>
            <Ionicons name="checkmark" size={espaco.x8} color={cor.areia} />
          </View>

          <Text style={estilos.titulo}>Conta criada</Text>
          <Text style={estilos.subtituloSucesso}>
            Tudo certo. Agora é só encontrar o profissional que você precisa.
          </Text>

          <View style={estilos.acaoSucesso}>
            <Botao titulo="Continuar" onPress={continuar} />
          </View>
        </View>
      </FundoAutenticacao>
    );
  }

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

      <Controller
        control={control}
        name="aceitouTermos"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <View style={estilos.termos}>
            <Pressable
              style={estilos.aceite}
              onPress={() => onChange(!value)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: value }}
              aria-checked={value}
              accessibilityLabel="Li e aceito os termos de uso e a política de privacidade">
              <Ionicons
                name={value ? 'checkbox' : 'square-outline'}
                size={espaco.x6}
                color={error ? cor.erro : cor.petroleo}
              />
              <Text style={estilos.textoAceite}>
                Li e aceito os termos de uso e a política de privacidade
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => (pressed ? estilos.linkPressionado : estilos.link)}
              onPress={() => router.push('/termos')}
              accessibilityRole="link">
              <Text style={estilos.textoLink}>Ler os termos e a política</Text>
            </Pressable>

            {error ? <Text style={estilos.erro}>{error.message}</Text> : null}
          </View>
        )}
      />

      {errors.root ? (
        <Text style={estilos.erro} accessibilityRole="alert">
          {errors.root.message}
        </Text>
      ) : null}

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
  termos: {
    marginBottom: espaco.x3,
  },
  aceite: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x3,
    minHeight: alvoToque,
  },
  textoAceite: {
    ...tipografia.rotulo,
    flex: 1,
    color: cor.grafite,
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
  sucesso: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x3,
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
  subtituloSucesso: {
    ...tipografia.corpo,
    color: cor.cinza,
    textAlign: 'center',
  },
  acaoSucesso: {
    width: '100%',
    maxWidth: 320,
    marginTop: espaco.x2,
  },
});
