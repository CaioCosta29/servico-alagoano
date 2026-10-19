import type { Avaliacao, Profissional } from '@/types';

export const profissionais: Profissional[] = [
  {
    id: "1",
    nome: "Rogério Santos",
    iniciais: "RS",
    verificado: true,
    telefone: "(82) 99912-3456",
    bairrosAtendidos: ["Ponta Verde", "Jatiúca", "Pajuçara"],
    categorias: [
      {
        slug: "eletricista",
        nome: "Eletricista",
        precoBase: 90,
        descricao: "Instalação de tomadas, chuveiros e troca de disjuntores.",
      },
    ],
    avaliacao: {
      media: 4.7,
      total: 23,
      criterios: { pontualidade: 4.8, qualidade: 4.9, comunicacao: 4.4 },
    },
  },
  {
    id: "2",
    nome: "Edvaldo Ramos",
    iniciais: "ER",
    verificado: true,
    telefone: "(82) 99845-7788",
    bairrosAtendidos: ["Ponta Verde", "Farol", "Poço", "Cruz das Almas"],
    categorias: [
      {
        slug: "eletricista",
        nome: "Eletricista",
        precoBase: 110,
        descricao: "Quadro de luz, aterramento e laudo elétrico residencial.",
      },
      {
        slug: "encanador",
        nome: "Encanador",
        precoBase: 95,
        descricao: "Caça-vazamento, troca de registro e desentupimento.",
      },
      {
        slug: "pintor",
        nome: "Pintor",
        precoBase: 75,
        descricao: "Pintura de ambiente interno, massa corrida e textura.",
      },
    ],
    avaliacao: {
      media: 4.9,
      total: 41,
      criterios: { pontualidade: 4.9, qualidade: 5.0, comunicacao: 4.8 },
    },
  },
  {
    id: "3",
    nome: "Simone Tavares",
    iniciais: "ST",
    verificado: true,
    telefone: "(82) 99764-2211",
    bairrosAtendidos: ["Ponta Verde", "Jatiúca"],
    categorias: [
      {
        slug: "eletricista",
        nome: "Eletricista",
        precoBase: 85,
        descricao: "Instalação de luminárias, ventiladores de teto e interfones.",
      },
    ],
    avaliacao: {
      media: 4.4,
      total: 12,
      criterios: { pontualidade: 4.6, qualidade: 4.5, comunicacao: 4.1 },
    },
  },
  {
    id: "4",
    nome: "Jailson Barros",
    iniciais: "JB",
    verificado: true,
    telefone: "(82) 99631-9087",
    bairrosAtendidos: ["Jatiúca", "Ponta Verde"],
    categorias: [
      {
        slug: "eletricista",
        nome: "Eletricista",
        precoBase: 75,
        descricao: "Reparos elétricos em geral e instalação de ar-condicionado.",
      },
    ],
    avaliacao: {
      media: 4.5,
      total: 18,
      criterios: { pontualidade: 3.3, qualidade: 4.9, comunicacao: 4.8 },
    },
  },
  {
    id: "5",
    nome: "Wellington Alves",
    iniciais: "WA",
    verificado: true,
    telefone: "(82) 99588-4433",
    bairrosAtendidos: ["Jatiúca", "Pajuçara"],
    categorias: [
      {
        slug: "eletricista",
        nome: "Eletricista",
        precoBase: 70,
        descricao: "Pequenos reparos e manutenção preventiva.",
      },
    ],
    indicacoes: 2,
  },
  {
    id: "6",
    nome: "Marcos Cavalcante",
    iniciais: "MC",
    verificado: false,
    telefone: "(82) 99477-1290",
    bairrosAtendidos: ["Pajuçara", "Poço"],
    categorias: [
      {
        slug: "eletricista",
        nome: "Eletricista",
        precoBase: 60,
        descricao: "Serviços elétricos residenciais de baixa complexidade.",
      },
    ],
    indicacoes: 3,
  },
  {
    id: "7",
    nome: "Cícero Monteiro",
    iniciais: "CM",
    verificado: true,
    telefone: "(82) 99322-6654",
    bairrosAtendidos: ["Farol", "Serraria"],
    categorias: [
      {
        slug: "eletricista",
        nome: "Eletricista",
        precoBase: 65,
        descricao: "Instalações elétricas e troca de fiação antiga.",
      },
    ],
    avaliacao: {
      media: 4.2,
      total: 2,
      criterios: { pontualidade: 4.0, qualidade: 4.5, comunicacao: 4.1 },
    },
    indicacoes: 4,
  },
  {
    id: "8",
    nome: "Maria das Graças",
    iniciais: "MG",
    verificado: true,
    telefone: "(82) 99210-8877",
    bairrosAtendidos: ["Ponta Verde", "Jatiúca", "Pajuçara", "Poço"],
    categorias: [
      {
        slug: "diarista",
        nome: "Diarista",
        precoBase: 150,
        descricao: "Faxina completa de apartamento de até três quartos.",
      },
    ],
    avaliacao: {
      media: 4.8,
      total: 31,
      criterios: { pontualidade: 4.9, qualidade: 4.9, comunicacao: 4.6 },
    },
  },
  {
    id: "9",
    nome: "Luciana Ferreira",
    iniciais: "LF",
    verificado: true,
    telefone: "(82) 99155-3322",
    bairrosAtendidos: ["Ponta Verde", "Farol"],
    categorias: [
      {
        slug: "diarista",
        nome: "Diarista",
        precoBase: 130,
        descricao: "Faxina e organização, com passadoria opcional.",
      },
      {
        slug: "baba",
        nome: "Babá",
        precoBase: 120,
        descricao: "Cuidado de crianças a partir de dois anos, por diária.",
      },
    ],
    avaliacao: {
      media: 4.6,
      total: 15,
      criterios: { pontualidade: 4.7, qualidade: 4.8, comunicacao: 4.3 },
    },
  },
  {
    id: "10",
    nome: "Josefa Lima",
    iniciais: "JL",
    verificado: true,
    telefone: "(82) 99044-5566",
    bairrosAtendidos: ["Jatiúca", "Cruz das Almas"],
    categorias: [
      {
        slug: "diarista",
        nome: "Diarista",
        precoBase: 140,
        descricao: "Faxina pesada, pós-obra e limpeza de vidros.",
      },
    ],
    indicacoes: 5,
  },
  {
    id: "11",
    nome: "Antônia Silva",
    iniciais: "AS",
    verificado: false,
    telefone: "(82) 98933-7711",
    bairrosAtendidos: ["Cruz das Almas", "Serraria"],
    categorias: [
      {
        slug: "diarista",
        nome: "Diarista",
        precoBase: 120,
        descricao: "Faxina semanal de casa térrea.",
      },
    ],
    avaliacao: {
      media: 4.3,
      total: 7,
      criterios: { pontualidade: 4.4, qualidade: 4.4, comunicacao: 4.1 },
    },
  },
  {
    id: "12",
    nome: "Severino Gomes",
    iniciais: "SG",
    verificado: true,
    telefone: "(82) 98822-4400",
    bairrosAtendidos: ["Ponta Verde", "Poço", "Farol"],
    categorias: [
      {
        slug: "encanador",
        nome: "Encanador",
        precoBase: 100,
        descricao: "Vazamentos, caixa de água e instalação de louças.",
      },
    ],
    avaliacao: {
      media: 4.5,
      total: 19,
      criterios: { pontualidade: 4.6, qualidade: 4.7, comunicacao: 4.2 },
    },
  },
  {
    id: "13",
    nome: "Paulo Henrique",
    iniciais: "PH",
    verificado: true,
    telefone: "(82) 98711-2233",
    bairrosAtendidos: ["Pajuçara", "Jatiúca"],
    categorias: [
      {
        slug: "encanador",
        nome: "Encanador",
        precoBase: 95,
        descricao: "Desentupimento e troca de tubulação aparente.",
      },
    ],
    avaliacao: {
      media: 4.1,
      total: 6,
      criterios: { pontualidade: 3.0, qualidade: 4.6, comunicacao: 4.7 },
    },
  },
  {
    id: "14",
    nome: "Djalma Costa",
    iniciais: "DC",
    verificado: true,
    telefone: "(82) 98600-9911",
    bairrosAtendidos: ["Ponta Verde", "Jatiúca"],
    categorias: [
      {
        slug: "pintor",
        nome: "Pintor",
        precoBase: 80,
        descricao: "Pintura interna e externa, com preparo de parede.",
      },
    ],
    avaliacao: {
      media: 4.6,
      total: 22,
      criterios: { pontualidade: 4.7, qualidade: 4.8, comunicacao: 4.3 },
    },
  }
];

/** RN-13: a média só é exibida a partir de 3 avaliações recebidas. */
export const MINIMO_AVALIACOES = 3;

export function exibeMedia(profissional: Profissional): boolean {
  return (profissional.avaliacao?.total ?? 0) >= MINIMO_AVALIACOES;
}

const rotuloCriterio: Record<keyof Avaliacao['criterios'], string> = {
  pontualidade: 'Pontualidade',
  qualidade: 'Qualidade do serviço',
  comunicacao: 'Comunicação',
};

export function listarCriterios(avaliacao: Avaliacao) {
  return (Object.keys(rotuloCriterio) as (keyof Avaliacao['criterios'])[]).map((chave) => ({
    chave,
    rotulo: rotuloCriterio[chave],
    nota: avaliacao.criterios[chave],
    // RN-14: 1 ponto ou mais abaixo da média do próprio profissional
    fraco: avaliacao.media - avaliacao.criterios[chave] >= 1,
  }));
}

/** RN-14, resumido para o card da busca. */
export function criterioFraco(profissional: Profissional): string | null {
  const { avaliacao } = profissional;
  if (!avaliacao || !exibeMedia(profissional)) return null;

  const fraco = listarCriterios(avaliacao).find((criterio) => criterio.fraco);
  return fraco ? `${fraco.rotulo} abaixo da média` : null;
}

export function acharProfissional(id: string): Profissional | undefined {
  return profissionais.find((item) => item.id === id);
}

export function categoriaDoProfissional(profissional: Profissional, slug: string) {
  return profissional.categorias.find((categoria) => categoria.slug === slug);
}

/** Atraso artificial para os estados de carregamento ficarem visíveis. */
const ATRASO_MS = 600;

/**
 * Vire para `true` para exercitar o estado de erro de tela da busca.
 * Existe porque o mock nunca falha sozinho, e a rubrica pede o estado.
 */
export const SIMULAR_FALHA = false;

export function buscarProfissionais(
  categoriaSlug: string,
  bairroNome: string,
): Promise<Profissional[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULAR_FALHA) {
        reject(new Error('Não foi possível carregar os profissionais.'));
        return;
      }

      resolve(
        profissionais.filter(
          (item) =>
            item.categorias.some((categoria) => categoria.slug === categoriaSlug) &&
            item.bairrosAtendidos.includes(bairroNome),
        ),
      );
    }, ATRASO_MS);
  });
}
