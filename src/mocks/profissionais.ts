/**
 * Fonte do `npm run seed`, no formato antigo do app. Nenhum arquivo em
 * app/ ou src/features/ importa daqui; o app lê do Firestore.
 *
 * Sem telefone de propósito: contato só é liberado depois do aceite
 * (RN-03), então não existe em profissionais.
 */
export type ProfissionalMock = {
  id: string;
  nome: string;
  verificado: boolean;
  categorias: { slug: string; nome: string; precoBase: number; descricao: string }[];
  /** Nomes de bairro; o seed converte para slug. */
  bairrosAtendidos: string[];
  avaliacao?: {
    media: number;
    total: number;
    criterios: { pontualidade: number; qualidade: number; comunicacao: number };
  };
  indicacoes?: number;
};

export const profissionais: ProfissionalMock[] = [
  {
    id: "1",
    nome: "Rogério Santos",
    verificado: true,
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
    verificado: true,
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
    verificado: true,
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
    verificado: true,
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
    verificado: true,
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
    verificado: false,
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
    verificado: true,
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
    verificado: true,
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
    verificado: true,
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
    verificado: true,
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
    verificado: false,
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
    verificado: true,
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
    verificado: true,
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
    verificado: true,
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
