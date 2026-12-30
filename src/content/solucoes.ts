export interface Solucao {
  titulo: string;
  itens: string[];
}

export const solucoes: Solucao[] = [
  {
    titulo: 'Diagnóstico de rentabilidade',
    itens: [
      'Análise de margens, preços e condições comerciais',
      'Identificação de oportunidades de melhoria',
      'Avaliação por produto, cliente ou canal, conforme os dados disponíveis',
    ],
  },
  {
    titulo: 'Reestruturação comercial',
    itens: [
      'Avaliação da estrutura comercial',
      'Revisão de processos e responsabilidades',
      'Indicadores de desempenho e estratégias de produtividade',
    ],
  },
  {
    titulo: 'Inteligência comercial e performance',
    itens: [
      'Análise de indicadores e acompanhamento do desempenho',
      'Identificação de oportunidades',
      'Apoio à tomada de decisão',
    ],
  },
];
