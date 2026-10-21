import Ionicons from '@expo/vector-icons/Ionicons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Botao } from '@/design-system/Botao';
import { alvoToque, cor, espaco, raio, tipografia } from '@/design-system/tokens';
import { useConexao } from '@/features/rede/useConexao';

type Etapa = 'explicacao' | 'camera' | 'preview' | 'enviado';
type Bloqueio = { origem: 'camera' | 'galeria'; podePedirDeNovo: boolean } | null;

export default function Verificacao() {
  const margens = useSafeAreaInsets();
  const { conectado } = useConexao();

  const [permissaoCamera, pedirPermissaoCamera] = useCameraPermissions();
  const [etapa, setEtapa] = useState<Etapa>('explicacao');
  const [foto, setFoto] = useState<string | null>(null);
  const [bloqueio, setBloqueio] = useState<Bloqueio>(null);
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);

  const camera = useRef<CameraView>(null);

  const abrirCamera = async () => {
    setBloqueio(null);

    const atual = permissaoCamera ?? (await pedirPermissaoCamera());

    if (!atual.granted) {
      const depois = atual.canAskAgain ? await pedirPermissaoCamera() : atual;

      if (!depois.granted) {
        setBloqueio({ origem: 'camera', podePedirDeNovo: depois.canAskAgain });
        return;
      }
    }

    setEtapa('camera');
  };

  const tirarFoto = async () => {
    const capturada = await camera.current?.takePictureAsync({ quality: 0.7 });
    if (!capturada?.uri) return;

    setFoto(capturada.uri);
    setEtapa('preview');
  };

  const abrirGaleria = async () => {
    setBloqueio(null);

    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissao.granted) {
      setBloqueio({ origem: 'galeria', podePedirDeNovo: permissao.canAskAgain });
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });

    if (resultado.canceled) return;

    setFoto(resultado.assets[0].uri);
    setEtapa('preview');
  };

  const confirmar = () => {
    if (!conectado) {
      setErroEnvio('Você está sem conexão. O documento só pode ser enviado online.');
      return;
    }

    setErroEnvio(null);
    setEtapa('enviado');
  };

  const refazer = () => {
    setFoto(null);
    setErroEnvio(null);
    setEtapa('explicacao');
  };

  const cabecalho = (titulo: string, aoVoltar: () => void) => (
    <View style={[estilos.cabecalho, { paddingTop: margens.top + espaco.x2 }]}>
      <Pressable
        style={({ pressed }) => (pressed ? estilos.voltarPressionado : estilos.voltar)}
        onPress={aoVoltar}
        accessibilityRole="button"
        accessibilityLabel="Voltar">
        <Ionicons name="chevron-back" size={espaco.x6} color={cor.petroleo} />
      </Pressable>
      <Text style={estilos.tituloTela}>{titulo}</Text>
    </View>
  );

  // Permissão negada — nunca deixa a tela em branco
  if (bloqueio) {
    const daCamera = bloqueio.origem === 'camera';

    return (
      <View style={estilos.tela}>
        {cabecalho('Verificar identidade', () => setBloqueio(null))}

        <View style={estilos.centralizado}>
          <View style={estilos.moldura}>
            <Ionicons
              name={daCamera ? 'camera-outline' : 'images-outline'}
              size={espaco.x8}
              color={cor.cinza}
            />
          </View>

          <Text style={estilos.tituloEstado}>
            {daCamera ? 'Sem acesso à câmera' : 'Sem acesso às suas fotos'}
          </Text>

          <Text style={estilos.apoio}>
            {bloqueio.podePedirDeNovo
              ? `Precisamos ${daCamera ? 'da câmera' : 'da galeria'} só para você enviar a foto do documento. Nada é acessado fora desse momento.`
              : `A permissão foi negada antes, e o sistema não pergunta de novo. Libere ${daCamera ? 'a câmera' : 'o acesso às fotos'} nas configurações do aparelho para continuar.`}
          </Text>

          <View style={estilos.acaoEstado}>
            {bloqueio.podePedirDeNovo ? (
              <Botao
                titulo="Permitir acesso"
                onPress={daCamera ? abrirCamera : abrirGaleria}
              />
            ) : (
              <Botao titulo="Abrir configurações" onPress={() => Linking.openSettings()} />
            )}

            <Botao
              titulo="Usar outro caminho"
              variante="secundario"
              onPress={() => setBloqueio(null)}
            />
          </View>
        </View>
      </View>
    );
  }

  if (etapa === 'camera') {
    return (
      <View style={estilos.telaCamera}>
        <CameraView ref={camera} style={estilos.visor} facing="back" />

        <View style={[estilos.controles, { paddingBottom: margens.bottom + espaco.x6 }]}>
          <Text style={estilos.dicaCamera}>
            Enquadre o documento inteiro, com os dados legíveis.
          </Text>

          <View style={estilos.linhaControles}>
            <Pressable
              style={({ pressed }) => (pressed ? estilos.secundarioPressionado : estilos.secundario)}
              onPress={() => setEtapa('explicacao')}
              accessibilityRole="button">
              <Text style={estilos.textoSecundario}>Cancelar</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => (pressed ? estilos.disparoPressionado : estilos.disparo)}
              onPress={tirarFoto}
              accessibilityRole="button"
              accessibilityLabel="Tirar foto">
              <Ionicons name="camera" size={espaco.x7} color={cor.areia} />
            </Pressable>

            <View style={estilos.espacador} />
          </View>
        </View>
      </View>
    );
  }

  if (etapa === 'preview' && foto) {
    return (
      <View style={estilos.tela}>
        {cabecalho('Confira a foto', refazer)}

        <ScrollView contentContainerStyle={estilos.conteudo}>
          <Image source={{ uri: foto }} style={estilos.previa} resizeMode="cover" />

          <Text style={estilos.apoio}>
            Confira se o documento aparece inteiro e se dá para ler os dados. Se não estiver bom,
            refaça.
          </Text>

          {erroEnvio ? (
            <View style={estilos.avisoErro}>
              <Ionicons name="cloud-offline-outline" size={espaco.x5} color={cor.erro} />
              <Text style={estilos.textoErro}>{erroEnvio}</Text>
            </View>
          ) : null}

          <Botao
            titulo="Confirmar envio"
            onPress={confirmar}
            desabilitado={!conectado}
          />
          <Botao titulo="Refazer" variante="secundario" onPress={refazer} />
        </ScrollView>
      </View>
    );
  }

  if (etapa === 'enviado') {
    return (
      <View style={estilos.tela}>
        {cabecalho('Verificar identidade', () => router.back())}

        <View style={estilos.centralizado}>
          <View style={estilos.selo}>
            <Ionicons name="checkmark" size={espaco.x8} color={cor.areia} />
          </View>

          <Text style={estilos.tituloEstado}>Documento enviado</Text>

          <View style={estilos.badge}>
            <Text style={estilos.textoBadge}>Em análise</Text>
          </View>

          <Text style={estilos.apoio}>
            Nossa equipe confere o documento e o selo de verificado aparece no seu perfil quando
            a análise terminar.
          </Text>

          <View style={estilos.acaoEstado}>
            <Botao titulo="Voltar ao perfil" onPress={() => router.back()} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={estilos.tela}>
      {cabecalho('Verificar identidade', () => router.back())}

      <ScrollView contentContainerStyle={estilos.conteudo} showsVerticalScrollIndicator={false}>
        <View style={estilos.cartao}>
          <Text style={estilos.secao}>O que enviar</Text>
          <Text style={estilos.apoio}>
            Uma foto de um documento oficial com foto — RG, CNH ou carteira de trabalho. O nome
            precisa bater com o da sua conta.
          </Text>
        </View>

        <View style={estilos.cartao}>
          <Text style={estilos.secao}>Por que pedimos</Text>
          <Text style={estilos.apoio}>
            A verificação é o que dá o selo de verificado e sustenta a confiança de quem contrata.
            O documento é usado só para essa conferência, não aparece no seu perfil e não é
            compartilhado com outros usuários, conforme a LGPD.
          </Text>
        </View>

        {!conectado ? (
          <View style={estilos.avisoErro}>
            <Ionicons name="cloud-offline-outline" size={espaco.x5} color={cor.erro} />
            <Text style={estilos.textoErro}>
              Você está sem conexão. Dá para tirar a foto, mas o envio só funciona online.
            </Text>
          </View>
        ) : null}

        <Botao titulo="Tirar foto" onPress={abrirCamera} />
        <Botao titulo="Escolher da galeria" variante="secundario" onPress={abrirGaleria} />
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

const disparo = {
  width: espaco.x16,
  height: espaco.x16,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: raio.pilula,
  backgroundColor: cor.petroleo,
} as const;

const secundario = {
  minWidth: alvoToque,
  minHeight: alvoToque,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: espaco.x4,
  borderRadius: raio.medio,
} as const;

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cor.areia,
  },
  telaCamera: {
    flex: 1,
    backgroundColor: cor.grafite,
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
  conteudo: {
    gap: espaco.x4,
    padding: espaco.x5,
    paddingBottom: espaco.x10,
  },
  cartao: {
    gap: espaco.x2,
    padding: espaco.x4,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.cartao,
  },
  secao: {
    ...tipografia.apoio,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: cor.cinza,
  },
  apoio: {
    ...tipografia.corpo,
    color: cor.cinza,
  },
  centralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.x3,
    paddingHorizontal: espaco.x6,
  },
  moldura: {
    width: espaco.x16,
    height: espaco.x16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    borderRadius: raio.pilula,
  },
  tituloEstado: {
    ...tipografia.destaque,
    color: cor.grafite,
    textAlign: 'center',
  },
  acaoEstado: {
    width: '100%',
    maxWidth: 320,
    marginTop: espaco.x2,
  },
  visor: {
    flex: 1,
  },
  controles: {
    gap: espaco.x4,
    paddingHorizontal: espaco.x5,
    paddingTop: espaco.x4,
    backgroundColor: cor.grafite,
  },
  dicaCamera: {
    ...tipografia.apoio,
    color: cor.areia,
    textAlign: 'center',
  },
  linhaControles: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  disparo,
  disparoPressionado: {
    ...disparo,
    backgroundColor: cor.petroleoPressionado,
  },
  secundario,
  secundarioPressionado: {
    ...secundario,
    backgroundColor: cor.petroleoPressionado,
  },
  textoSecundario: {
    ...tipografia.botao,
    color: cor.areia,
  },
  espacador: {
    minWidth: alvoToque,
  },
  previa: {
    width: '100%',
    height: espaco.x24 * 3,
    borderRadius: raio.cartao,
    borderWidth: 1,
    borderColor: cor.bordaCampo,
    backgroundColor: cor.painel,
  },
  avisoErro: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.x3,
    padding: espaco.x4,
    backgroundColor: cor.painel,
    borderWidth: 1,
    borderColor: cor.erro,
    borderRadius: raio.medio,
  },
  textoErro: {
    ...tipografia.apoio,
    flex: 1,
    color: cor.grafite,
  },
  selo: {
    width: espaco.x16,
    height: espaco.x16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.pilula,
    backgroundColor: cor.sucesso,
  },
  badge: {
    paddingVertical: espaco.x2,
    paddingHorizontal: espaco.x4,
    borderRadius: raio.pilula,
    backgroundColor: cor.ambar,
  },
  textoBadge: {
    ...tipografia.rotulo,
    color: cor.grafite,
  },
});
