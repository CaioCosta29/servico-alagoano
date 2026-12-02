import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import * as firebaseAuth from 'firebase/auth';
import {
  connectFirestoreEmulator,
  getFirestore,
  initializeFirestore,
  type DocumentSnapshot,
  type Firestore,
  type QuerySnapshot,
} from 'firebase/firestore';

/**
 * Único ponto do app que conhece o Firebase. Só os services importam
 * daqui — telas nunca (CLAUDE.md).
 *
 * A configuração vem de variáveis EXPO_PUBLIC_*, lidas do arquivo
 * app/.env.local (já ignorado pelo git):
 *
 *   EXPO_PUBLIC_FIREBASE_API_KEY
 *   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN
 *   EXPO_PUBLIC_FIREBASE_PROJECT_ID
 *   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET
 *   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
 *   EXPO_PUBLIC_FIREBASE_APP_ID
 *
 * Para desenvolver contra o emulador do Firestore, em vez do projeto
 * real, defina também EXPO_PUBLIC_FIRESTORE_EMULATOR_HOST=localhost:8080
 * e, para o Authentication, EXPO_PUBLIC_AUTH_EMULATOR_HOST=localhost:9099
 *
 * As chaves EXPO_PUBLIC_* ficam embutidas no app: a chave de API do
 * Firebase identifica o projeto, não protege nada. Quem protege os
 * dados é o firestore.rules.
 */
const configuracao = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const hostEmulador = process.env.EXPO_PUBLIC_FIRESTORE_EMULATOR_HOST;

const app = getApps().length > 0 ? getApp() : initializeApp(configuracao);

function criarFirestore(): Firestore {
  try {
    // Detecta sozinho quando o WebChannel não passa (comum em rede
    // móvel e em alguns Androids) e cai para long polling.
    const novo = initializeFirestore(app, { experimentalAutoDetectLongPolling: true });

    if (hostEmulador) {
      const [host, porta] = hostEmulador.split(':');
      connectFirestoreEmulator(novo, host, Number(porta));
    }

    return novo;
  } catch {
    // Recarga a quente: o módulo é reavaliado, mas o Firestore já
    // foi iniciado e não aceita nova configuração.
    return getFirestore(app);
  }
}

export const db = criarFirestore();

const { connectAuthEmulator, getAuth, initializeAuth } = firebaseAuth;

// Só existe no build React Native do pacote. Os tipos publicados não o
// declaram, e no web ele vem undefined.
const { getReactNativePersistence } = firebaseAuth as typeof firebaseAuth & {
  getReactNativePersistence?: (armazenamento: typeof AsyncStorage) => firebaseAuth.Persistence;
};

/** No celular a sessão é guardada no AsyncStorage; o web já persiste sozinho. */
function iniciarAuth(): firebaseAuth.Auth {
  if (!getReactNativePersistence) return getAuth(app);

  try {
    return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch {
    // Recarga a quente: o Auth já foi iniciado.
    return getAuth(app);
  }
}

function criarAuth(): firebaseAuth.Auth {
  const novo = iniciarAuth();
  const emulador = process.env.EXPO_PUBLIC_AUTH_EMULATOR_HOST;

  // emulatorConfig já preenchido = recarga a quente, não reconectar.
  if (emulador && !novo.emulatorConfig) {
    connectAuthEmulator(novo, `http://${emulador}`, { disableWarnings: true });
  }

  return novo;
}

export const auth = criarAuth();

/**
 * Sem conexão, o Firestore não falha: responde com o cache local, que
 * pode estar vazio. Vazio vindo do cache significa "não consegui
 * perguntar", e não "não existe" — a tela precisa mostrar o erro, não o
 * estado vazio. Dado em cache que não está vazio segue valendo: é o que
 * já foi carregado na sessão.
 */
export function exigirResposta(snapshot: QuerySnapshot | DocumentSnapshot): void {
  const vazio = 'docs' in snapshot ? snapshot.empty : !snapshot.exists();

  if (snapshot.metadata.fromCache && vazio) {
    throw Object.assign(new Error('Sem resposta do servidor.'), { code: 'sem-resposta' });
  }
}

/**
 * Registra o erro técnico no console. A tela mostra só a mensagem
 * amigável; sem isto o motivo real (permission-denied, unavailable...)
 * se perde. Registra apenas código e mensagem do erro — nunca dados
 * de formulário.
 */
export function registrarErro(servico: string, erro: unknown): void {
  const codigo =
    typeof erro === 'object' && erro !== null && 'code' in erro ? String(erro.code) : 'sem-codigo';
  const mensagem = erro instanceof Error ? erro.message : String(erro);

  console.error(`[${servico}]`, codigo, mensagem);
}
