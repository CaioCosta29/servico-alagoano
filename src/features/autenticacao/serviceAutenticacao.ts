import {
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
  onIdTokenChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, runTransaction, serverTimestamp } from 'firebase/firestore';

import { VERSAO_TERMOS } from '@/features/autenticacao/schema';
import { excluirTodasDoUsuario } from '@/features/solicitacao/serviceSolicitacao';
import { auth, db } from '@/lib/firebase';
import type { Usuario } from '@/types';

/** Erros que o uso normal provoca. Qualquer outro código é inesperado. */
const ERROS_ESPERADOS: Record<string, string> = {
  'auth/invalid-credential': 'E-mail ou senha incorretos.',
  'auth/wrong-password': 'E-mail ou senha incorretos.',
  'auth/user-not-found': 'E-mail ou senha incorretos.',
  'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
  'auth/invalid-email': 'E-mail inválido.',
  'auth/weak-password': 'Escolha uma senha mais forte.',
  'auth/user-disabled': 'Esta conta foi desativada.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente de novo.',
  'auth/network-request-failed': 'Sem conexão. Verifique a internet e tente de novo.',
};

/** Registra só o código (nunca e-mail ou senha) e devolve o erro traduzido. */
function traduzirErro(erro: unknown): Error {
  const codigo = (erro as { code?: string }).code ?? 'sem-codigo';
  const mensagem = ERROS_ESPERADOS[codigo];

  if (mensagem) {
    console.warn('[serviceAutenticacao]', codigo);
    return new Error(mensagem);
  }

  console.error('[serviceAutenticacao]', codigo);
  return new Error('Não foi possível concluir. Tente de novo em instantes.');
}

export async function entrar(email: string, senha: string): Promise<void> {
  try {
    await signInWithEmailAndPassword(auth, email, senha);
  } catch (erro) {
    throw traduzirErro(erro);
  }
}

export async function cadastrar(nome: string, email: string, senha: string): Promise<void> {
  let conta;

  try {
    ({ user: conta } = await createUserWithEmailAndPassword(auth, email, senha));
  } catch (erro) {
    throw traduzirErro(erro);
  }

  try {
    await updateProfile(conta, { displayName: nome });

    // Transação em vez de setDoc: sem conexão, o setDoc fica pendente
    // para sempre; a transação falha, e dá para desfazer a conta.
    const referencia = doc(db, 'usuarios', conta.uid);
    await runTransaction(db, async (transacao) => {
      transacao.set(referencia, {
        nome,
        email: conta.email,
        criadoEm: serverTimestamp(),
        aceiteTermosEm: serverTimestamp(),
        versaoTermos: VERSAO_TERMOS,
      });
    });
  } catch (erro) {
    const traduzido = traduzirErro(erro);

    // Não deixar conta sem documento.
    await deleteUser(conta).catch(traduzirErro);
    throw traduzido;
  }

  // Renova o token para o observador receber o nome. A conta já está
  // completa, então uma falha aqui não desfaz o cadastro.
  await conta.getIdToken(true).catch(traduzirErro);
}

/** Na exclusão, os mesmos códigos pedem outras mensagens. */
function traduzirErroDeExclusao(erro: unknown): Error {
  const codigo = (erro as { code?: string }).code ?? 'sem-codigo';

  if (codigo === 'auth/invalid-credential' || codigo === 'auth/wrong-password') {
    console.warn('[serviceAutenticacao]', codigo);
    return new Error('Senha incorreta.');
  }

  // 'unavailable' é o Firestore sem conexão.
  if (codigo === 'unavailable' || codigo === 'auth/network-request-failed') {
    console.warn('[serviceAutenticacao]', codigo);
    return new Error('Falha de rede. Verifique a internet e tente de novo.');
  }

  return traduzirErro(erro);
}

/**
 * LGPD art. 18. A conta vai por último: sem ela, as regras não deixariam
 * mais apagar os dados. Se falhar no meio, repetir a exclusão conclui.
 */
export async function excluirConta(senha: string): Promise<void> {
  const conta = auth.currentUser;

  try {
    if (!conta?.email) throw new Error('Sem usuário autenticado.');

    await reauthenticateWithCredential(conta, EmailAuthProvider.credential(conta.email, senha));
    await excluirTodasDoUsuario(conta.uid);
    // Transação: sem conexão ela falha, em vez de ficar pendente.
    await runTransaction(db, async (transacao) => {
      transacao.delete(doc(db, 'usuarios', conta.uid));
    });
    await deleteUser(conta);
  } catch (erro) {
    throw traduzirErroDeExclusao(erro);
  }
}

export function sair(): Promise<void> {
  return signOut(auth);
}

function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';

  return ((partes[0]?.[0] ?? '') + ultima).toUpperCase();
}

/** Chama `aoMudar` com o usuário atual, ou null sem sessão. */
export function observarUsuario(aoMudar: (usuario: Usuario | null) => void): () => void {
  return onIdTokenChanged(auth, (conta) => {
    if (!conta) {
      aoMudar(null);
      return;
    }

    const email = conta.email ?? '';
    const nome = conta.displayName || email;

    aoMudar({ nome, email, iniciais: iniciais(nome) });
  });
}
