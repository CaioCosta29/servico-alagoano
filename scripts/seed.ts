/**
 * Popula categorias, bairros e profissionais no Firestore a partir de
 * src/mocks/. Rode com: npm run seed
 *
 * Credencial: baixe a chave da conta de serviço no console do Firebase
 * (Configurações do projeto → Contas de serviço → Gerar nova chave) e
 * salve como scripts/serviceAccount.json. O arquivo está no .gitignore:
 * quem tem essa chave escreve no banco sem passar pelo firestore.rules.
 *
 * Para semear o emulador, em vez do projeto real, defina
 * FIRESTORE_EMULATOR_HOST (ex.: localhost:8080) — não precisa de chave.
 *
 * É um upsert por id: rodar de novo reescreve os mesmos documentos.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { cert, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

import { bairros } from '../src/mocks/bairros';
import { categorias } from '../src/mocks/categorias';
import { profissionais } from '../src/mocks/profissionais';

/** REQUISITOS §8: o seed inicial traz apenas Maceió. */
const CIDADE = 'Maceió';

const caminhoChave = resolve(__dirname, 'serviceAccount.json');
const usaEmulador = Boolean(process.env.FIRESTORE_EMULATOR_HOST);

function conectar() {
  if (usaEmulador) {
    initializeApp({ projectId: process.env.GCLOUD_PROJECT ?? 'demo-servico-alagoano' });
    return `emulador em ${process.env.FIRESTORE_EMULATOR_HOST}`;
  }

  if (!existsSync(caminhoChave)) {
    console.error(
      'Falta scripts/serviceAccount.json.\n' +
        'Baixe a chave em Configurações do projeto → Contas de serviço no console do Firebase.',
    );
    process.exit(1);
  }

  const chave = JSON.parse(readFileSync(caminhoChave, 'utf-8')) as { project_id: string };
  initializeApp({ credential: cert(caminhoChave) });
  return `projeto ${chave.project_id}`;
}

async function semear() {
  const destino = conectar();
  const db = getFirestore();

  const slugsDeCategoria = new Set(categorias.map((categoria) => categoria.slug));
  const slugDoBairro = new Map(bairros.map((bairro) => [bairro.nome, bairro.slug]));

  const lote = db.batch();

  for (const categoria of categorias) {
    lote.set(db.collection('categorias').doc(categoria.slug), {
      nome: categoria.nome,
      icone: categoria.icone,
      localExecucao: categoria.localExecucao,
    });
  }

  for (const bairro of bairros) {
    lote.set(db.collection('bairros').doc(bairro.slug), {
      nome: bairro.nome,
      cidade: CIDADE,
    });
  }

  for (const profissional of profissionais) {
    const categoriaIds = profissional.categorias.map((categoria) => categoria.slug);

    for (const slug of categoriaIds) {
      if (!slugsDeCategoria.has(slug)) {
        throw new Error(`${profissional.nome} aponta para a categoria inexistente "${slug}".`);
      }
    }

    const bairrosAtendidos = profissional.bairrosAtendidos.map((nome) => {
      const slug = slugDoBairro.get(nome);
      if (!slug) throw new Error(`${profissional.nome} atende o bairro inexistente "${nome}".`);
      return slug;
    });

    // Montado campo a campo: não há como o telefone ir junto (RN-03).
    lote.set(db.collection('profissionais').doc(profissional.id), {
      nome: profissional.nome,
      verificado: profissional.verificado,
      categoriaIds,
      categorias: profissional.categorias.map((categoria) => ({
        categoriaId: categoria.slug,
        preco: categoria.precoBase,
        descricao: categoria.descricao,
      })),
      bairrosAtendidos,
      mediaAvaliacoes: profissional.avaliacao?.media ?? null,
      totalAvaliacoes: profissional.avaliacao?.total ?? 0,
      criterios: profissional.avaliacao?.criterios ?? null,
      indicacoes: profissional.indicacoes ?? 0,
    });
  }

  await lote.commit();

  console.log(`Gravado no ${destino}:`);
  console.log(`  categorias:    ${categorias.length}`);
  console.log(`  bairros:       ${bairros.length}`);
  console.log(`  profissionais: ${profissionais.length}`);
}

semear().catch((erro) => {
  console.error('Seed falhou:', erro instanceof Error ? erro.message : erro);
  process.exit(1);
});
