export interface Disciplina {
  id: number;
  nome: string;
  periodo: number;
}

export interface Regra {
  requisitos: number[];
  libera: number;
}

export const disciplinas_ids = [
  'Introdução à Computação', 'Cálculo I', 'Geometria Analítica e Álgebra Linear', 'Empreendedorismo',
  'Algoritmos e Programação', 'Cálculo II', 'Álgebra Linear Computacional', 'Sistemas Digitais', 'Matemática Discreta',
  'Algoritmos e Estruturas de Dados', 'Gerência de Projetos', 'Metodologia Científica', 'Arquitetura I', 'Introdução à Teoria de Grafos',
  'Técnicas de Busca e Ordenação', 'UCE I', 'Probabilidade e Estatística', 'Arquitetura II', 'Programação Orientada a Objetos',
  'Organização de Sistemas de Arquivos', 'Pesquisa Operacional', 'Engenharia de Software', 'Sistemas Operacionais', 'Desenvolvimento Web', 'Projeto e Análise de Algoritmos',
  'Banco de Dados', 'UCE II', 'Paradigmas de Programação', 'Algoritmos em Grafos', 'Complexidade de Problemas e Aproximação',
  'Gerenciamento de Aplicações em BD', 'Computação Gráfica', 'Sistemas Distribuídos', 'Redes de Computadores', 'Linguagens Formais e Autômatos',
  'Introdução à Inteligência Artificial', 'Informática, Ética e Sociedade', 'Compiladores', 'Optativa I',
  'Projeto, Estágio e Conclusão de Curso', 'Optativa II', 'UCE III',
  'Administração', 'Optativa III',
];

// Organização por períodos (1º ao 8º período)
export const disciplinasPorPeriodo: Record<number, Disciplina[]> = {
  1: [
    { id: 0, nome: 'Introdução à Computação', periodo: 1 },
    { id: 1, nome: 'Cálculo I', periodo: 1 },
    { id: 2, nome: 'Geometria Analítica e Álgebra Linear', periodo: 1 },
    { id: 3, nome: 'Empreendedorismo', periodo: 1 },
  ],
  2: [
    { id: 4, nome: 'Algoritmos e Programação', periodo: 2 },
    { id: 5, nome: 'Cálculo II', periodo: 2 },
    { id: 6, nome: 'Álgebra Linear Computacional', periodo: 2 },
    { id: 7, nome: 'Sistemas Digitais', periodo: 2 },
    { id: 8, nome: 'Matemática Discreta', periodo: 2 },
  ],
  3: [
    { id: 9, nome: 'Algoritmos e Estruturas de Dados', periodo: 3 },
    { id: 10, nome: 'Gerência de Projetos', periodo: 3 },
    { id: 11, nome: 'Metodologia Científica', periodo: 3 },
    { id: 12, nome: 'Arquitetura I', periodo: 3 },
    { id: 13, nome: 'Introdução à Teoria de Grafos', periodo: 3 },
  ],
  4: [
    { id: 14, nome: 'Técnicas de Busca e Ordenação', periodo: 4 },
    { id: 15, nome: 'UCE I', periodo: 4 },
    { id: 16, nome: 'Probabilidade e Estatística', periodo: 4 },
    { id: 17, nome: 'Arquitetura II', periodo: 4 },
    { id: 18, nome: 'Programação Orientada a Objetos', periodo: 4 },
  ],
  5: [
    { id: 19, nome: 'Organização de Sistemas de Arquivos', periodo: 5 },
    { id: 20, nome: 'Pesquisa Operacional', periodo: 5 },
    { id: 21, nome: 'Engenharia de Software', periodo: 5 },
    { id: 22, nome: 'Sistemas Operacionais', periodo: 5 },
    { id: 23, nome: 'Desenvolvimento Web', periodo: 5 },
    { id: 24, nome: 'Projeto e Análise de Algoritmos', periodo: 5 },
  ],
  6: [
    { id: 25, nome: 'Banco de Dados', periodo: 6 },
    { id: 26, nome: 'UCE II', periodo: 6 },
    { id: 27, nome: 'Paradigmas de Programação', periodo: 6 },
    { id: 28, nome: 'Algoritmos em Grafos', periodo: 6 },
    { id: 29, nome: 'Complexidade de Problemas e Aproximação', periodo: 6 },
  ],
  7: [
    { id: 30, nome: 'Gerenciamento de Aplicações em BD', periodo: 7 },
    { id: 31, nome: 'Computação Gráfica', periodo: 7 },
    { id: 32, nome: 'Sistemas Distribuídos', periodo: 7 },
    { id: 33, nome: 'Redes de Computadores', periodo: 7 },
    { id: 34, nome: 'Linguagens Formais e Autômatos', periodo: 7 },
  ],
  8: [
    { id: 35, nome: 'Introdução à Inteligência Artificial', periodo: 8 },
    { id: 36, nome: 'Informática, Ética e Sociedade', periodo: 8 },
    { id: 37, nome: 'Compiladores', periodo: 8 },
    { id: 38, nome: 'Optativa I', periodo: 8 },
    { id: 39, nome: 'Projeto, Estágio e Conclusão de Curso', periodo: 8 },
    { id: 40, nome: 'Optativa II', periodo: 8 },
    { id: 41, nome: 'UCE III', periodo: 8 },
    { id: 42, nome: 'Administração', periodo: 8 },
    { id: 43, nome: 'Optativa III', periodo: 8 },
  ],
};

export const regras: Regra[] = [
  { requisitos: [0], libera: 4 },
  { requisitos: [1], libera: 5 },
  { requisitos: [2], libera: 6 },
  { requisitos: [4], libera: 9 },
  { requisitos: [4], libera: 20 },
  { requisitos: [5], libera: 16 },
  { requisitos: [6, 9], libera: 31 },
  { requisitos: [7], libera: 12 },
  { requisitos: [8], libera: 13 },
  { requisitos: [8, 14], libera: 24 },
  { requisitos: [8], libera: 34 },
  { requisitos: [9], libera: 10 },
  { requisitos: [9], libera: 14 },
  { requisitos: [9], libera: 18 },
  { requisitos: [10], libera: 21 },
  { requisitos: [11], libera: 27 },
  { requisitos: [12], libera: 17 },
  { requisitos: [13], libera: 28 },
  { requisitos: [14], libera: 25 },
  { requisitos: [15], libera: 26 },
  { requisitos: [16], libera: 29 },
  { requisitos: [17], libera: 32 },
  { requisitos: [18], libera: 19 },
  { requisitos: [20], libera: 22 },
  { requisitos: [21], libera: 23 },
  { requisitos: [25], libera: 30 },
  { requisitos: [28], libera: 33 },
];

export const sem_requisitos = [0, 1, 2, 3, 7, 8, 10, 11, 15, 19, 26, 35, 36, 37, 38, 40, 42];
