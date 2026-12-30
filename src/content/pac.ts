/** Regras de comunicação do PAC: seção 6 de docs/architecture.md. */
export const pac = {
  seo: {
    titulo: 'PAC, Programa de Acolhimento ao Colaborador | M.L. Consultoria',
    descricao: 'Programa em fase piloto para empresas que querem acolher o colaborador que pede ajuda com o álcool.',
  },
  titulo: 'PAC, Programa de Acolhimento ao Colaborador',
  texto:
    'Para RH e saúde ocupacional. No PAC, a pessoa vai poder pedir ajuda com o álcool sem dizer o nome, e a empresa vai acompanhar só números gerais.',
  aviso: 'Programa em fase piloto. O canal ainda não está no ar.',
  sigilo: {
    titulo: 'O que a empresa vai ver, e o que não vai',
    ve: {
      titulo: 'A empresa vai ver',
      itens: ['Números gerais de uso do programa', 'Nada quando o grupo for pequeno demais, para ninguém ser reconhecido'],
    },
    naoVe: {
      titulo: 'A empresa não vai ver',
      itens: ['Quem procurou o canal', 'O que foi dito na conversa', 'Nome, matrícula ou e-mail do trabalho, que o canal não vai pedir'],
    },
    limite: {
      titulo: 'O limite do sigilo',
      texto:
        'Há situações em que o sigilo pode ser quebrado, como risco grave à vida. O colaborador vai ser avisado disso antes de começar a conversa.',
    },
  },
  programa: {
    titulo: 'O que a empresa recebe junto com o canal',
    itens: [
      'Política de acolhimento e de não punir quem pede ajuda, para a direção assinar',
      'Fluxo de atendimento, encaminhamento e crise',
      'Orientação para líderes e RH: o que observar, como abordar e o que nunca perguntar',
      'Material de divulgação do canal',
    ],
    limiteTitulo: 'O que o PAC não faz',
    limite:
      'O programa acolhe, orienta e encaminha, por exemplo para o CAPS AD, a rede do SUS e grupos de apoio. Ele não faz diagnóstico nem tratamento.',
  },
  ajuda: {
    titulo: 'Precisa de ajuda para você agora?',
    texto:
      'Esta página é para empresas e não recebe pedidos de acolhimento. Em emergência, ligue para o SAMU, 192. Para apoio emocional, ligue para o CVV, 188. Para cuidado com álcool e outras drogas, procure o CAPS AD ou a unidade de saúde da sua cidade.',
  },
  chamada: {
    titulo: 'Vamos conversar sobre o piloto na sua empresa?',
    botao: 'Falar sobre o PAC',
    paginaCompleta: { rotulo: 'Ver a página completa do PAC', href: 'https://pac-mlconsultoria.netlify.app/' },
  },
};
