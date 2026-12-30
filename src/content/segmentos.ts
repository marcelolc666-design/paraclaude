export interface Segmento {
  titulo: string;
  paragrafos: string[];
  desafios: string[];
}

export const paginaSegmentos = {
  seo: {
    titulo: 'Segmentos atendidos | M.L. Consultoria Empresarial',
    descricao: 'Consultoria comercial e de rentabilidade direcionada às indústrias fabricantes de alimentos.',
  },
  titulo: 'Conhecimento aplicado à indústria alimentícia.',
  texto: 'A M.L. direciona inicialmente sua atuação às indústrias fabricantes de alimentos, considerando os desafios específicos do setor.',
  tituloDesafios: 'Desafios que merecem atenção',
};

/** Para incluir um segmento, basta acrescentar um item. */
export const segmentos: Segmento[] = [
  {
    titulo: 'Indústria fabricante de alimentos',
    paragrafos: [
      'Preço, custo e condição comercial precisam caminhar juntos para que a venda se transforme em resultado.',
      'Nosso propósito é apoiar gestores na compreensão dos resultados comerciais e na construção de estruturas de gestão mais eficientes.',
    ],
    desafios: [
      'Formação de preços e margens',
      'Rentabilidade por produto, cliente ou canal',
      'Gestão de clientes e canais comerciais',
      'Competitividade e desempenho comercial',
      'Eficiência dos processos',
    ],
  },
];
