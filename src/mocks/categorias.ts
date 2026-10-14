import type { Categoria } from '@/types';

export const categorias: Categoria[] = [
  { id: '1', nome: 'Diarista', slug: 'diarista', localExecucao: 'NO_CLIENTE', icone: 'sparkles-outline' },
  { id: '2', nome: 'Eletricista', slug: 'eletricista', localExecucao: 'NO_CLIENTE', icone: 'flash-outline' },
  { id: '3', nome: 'Encanador', slug: 'encanador', localExecucao: 'NO_CLIENTE', icone: 'water-outline' },
  { id: '4', nome: 'Pintor', slug: 'pintor', localExecucao: 'NO_CLIENTE', icone: 'color-fill-outline' },
  { id: '5', nome: 'Montador de móveis', slug: 'montador-moveis', localExecucao: 'NO_CLIENTE', icone: 'bed-outline' },
  { id: '6', nome: 'Jardineiro', slug: 'jardineiro', localExecucao: 'NO_CLIENTE', icone: 'leaf-outline' },
  { id: '7', nome: 'Babá', slug: 'baba', localExecucao: 'NO_CLIENTE', icone: 'happy-outline' },
  { id: '8', nome: 'Cuidador de idosos', slug: 'cuidador-idosos', localExecucao: 'NO_CLIENTE', icone: 'heart-outline' },
  { id: '9', nome: 'Professor particular', slug: 'professor-particular', localExecucao: 'NO_CLIENTE', icone: 'book-outline' },
  { id: '10', nome: 'Chaveiro', slug: 'chaveiro', localExecucao: 'NO_CLIENTE', icone: 'key-outline' },
  { id: '11', nome: 'Mecânico', slug: 'mecanico', localExecucao: 'NO_PROFISSIONAL', icone: 'build-outline' },
  { id: '12', nome: 'Manicure', slug: 'manicure', localExecucao: 'NO_PROFISSIONAL', icone: 'hand-left-outline' },
  { id: '13', nome: 'Barbeiro', slug: 'barbeiro-cabeleireiro', localExecucao: 'NO_PROFISSIONAL', icone: 'cut-outline' },
  { id: '14', nome: 'Costureira', slug: 'costureira', localExecucao: 'NO_PROFISSIONAL', icone: 'shirt-outline' },
];

export function acharCategoria(slug: string): Categoria | undefined {
  return categorias.find((categoria) => categoria.slug === slug);
}
