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
    const novo = initializeFirestore(app, { experimentalAutoDetectLongPolling: true });

    if (hostEmulador) {
      const [host, porta] = hostEmulador.split(':');
      connectFirestoreEmulator(novo, host, Number(porta));
    }

    return novo;
  } catch {
    return getFirestore(app);
  }
}

export const db = criarFirestore();

const { connectAuthEmulator, getAuth, initializeAuth } = firebaseAuth;

const { getReactNativePersistence } = firebaseAuth as typeof firebaseAuth & {
  getReactNativePersistence?: (armazenamento: typeof AsyncStorage) => firebaseAuth.Persistence;
};

function iniciarAuth(): firebaseAuth.Auth {
  if (!getReactNativePersistence) return getAuth(app);

  try {
    return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch {
    return getAuth(app);
  }
}

function criarAuth(): firebaseAuth.Auth {
  const novo = iniciarAuth();
  const emulador = process.env.EXPO_PUBLIC_AUTH_EMULATOR_HOST;

  if (emulador && !novo.emulatorConfig) {
    connectAuthEmulator(novo, `http://${emulador}`, { disableWarnings: true });
  }

  return novo;
}

export const auth = criarAuth();

export function exigirResposta(snapshot: QuerySnapshot | DocumentSnapshot): void {
  const vazio = 'docs' in snapshot ? snapshot.empty : !snapshot.exists();

  if (snapshot.metadata.fromCache && vazio) {
    throw Object.assign(new Error('Sem resposta do servidor.'), { code: 'sem-resposta' });
  }
}

export function registrarErro(servico: string, erro: unknown): void {
  const codigo =
    typeof erro === 'object' && erro !== null && 'code' in erro ? String(erro.code) : 'sem-codigo';
  const mensagem = erro instanceof Error ? erro.message : String(erro);

  console.error(`[${servico}]`, codigo, mensagem);
}
