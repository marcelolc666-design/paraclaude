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

export const paginaSolucoes = {
  seo: {
    titulo: 'Soluções | M.L. Consultoria Empresarial',
    descricao: 'Diagnóstico de rentabilidade, reestruturação comercial e inteligência comercial para melhorar margens e gestão.',
  },
  titulo: 'Soluções para melhorar a gestão e a rentabilidade.',
  texto: 'Três frentes de trabalho que podem ser combinadas conforme a realidade da sua empresa.',
  metodo: {
    titulo: 'Como trabalhamos',
    texto: 'As soluções seguem o Método M.L. 360°, que vai do mapeamento da empresa ao acompanhamento dos indicadores.',
    link: 'Conhecer o Método M.L. 360°',
  },
};
