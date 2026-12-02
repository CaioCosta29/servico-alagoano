import type { TextStyle } from 'react-native';

const paleta = {
  petroleo: '#10504C',
  petroleoPressionado: '#0B3B38',
  ambar: '#E08A3C',
  areia: '#F6F2EA',
  grafite: '#1B1C1A',
  cinza: '#5F5E58',
  sucesso: '#2E7D52',
  erro: '#C4462F',
  petroleoSuave: '#E3EDEB',
  sucessoSuave: '#E2EFE6',
  erroSuave: '#F7E4E0',
  cinzaSuave: '#EBE8E1',
} as const;

export const cor = {
  ...paleta,
  painel: '#FDFBF7',
  bordaCampo: paleta.cinza,
} as const;
export const alvoToque = 48;

export const espaco = {
  x1: 4,
  x2: 8,
  x3: 12,
  x4: 16,
  x5: 20,
  x6: 24,
  x7: 28,
  x8: 32,
  x9: 36,
  x10: 40,
  x12: 48,
  x14: 56,
  x16: 64,
  x20: 80,
  x24: 96,
} as const;

export const tipografia = {
  titulo: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  subtitulo: { fontSize: 20, lineHeight: 28, fontWeight: '600' },
  corpo: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  rotulo: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  apoio: { fontSize: 13, lineHeight: 20, fontWeight: '400' },
  botao: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  destaque: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
} as const satisfies Record<string, TextStyle>;

export const raio = {
  pequeno: 4,
  medio: 8,
  cartao: 12,
  grande: 16,
  extra: 24,
  pilula: 999,
} as const;

export const gradienteAutenticacao = {
  cores: ['#EFE0DA', cor.areia, cor.areia, '#E1E7F1'],
  posicoes: [0, 0.38, 0.62, 1],
  inicio: { x: 0, y: 0.5 },
  fim: { x: 1, y: 0.5 },
} as const;
