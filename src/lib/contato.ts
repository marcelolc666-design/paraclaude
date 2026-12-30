export interface DadosContato {
  nome: string;
  empresa: string;
  email: string;
  telefone: string;
  desafio: string;
  consentimento: boolean;
}

export type ErrosContato = Partial<Record<keyof DadosContato, string>>;

/** Orienta o visitante antes do envio. Não substitui o tratamento dos dados recebidos como não confiáveis. */
export function validarContato(dados: DadosContato): ErrosContato {
  const erros: ErrosContato = {};
  const email = dados.email.trim();
  const digitos = dados.telefone.replace(/\D/g, '');

  if (!dados.nome.trim()) erros.nome = 'Informe seu nome.';
  if (!dados.empresa.trim()) erros.empresa = 'Informe o nome da empresa.';
  if (!email && !dados.telefone.trim()) erros.email = 'Informe um e-mail ou um telefone para a resposta.';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erros.email = 'Confira o e-mail. Exemplo: nome@empresa.com.br';
  if (dados.telefone.trim() && (digitos.length < 10 || digitos.length > 13)) erros.telefone = 'Confira o telefone, com DDD.';
  if (!dados.desafio) erros.desafio = 'Escolha o principal desafio.';
  if (!dados.consentimento) erros.consentimento = 'Para enviar, é preciso concordar com o uso dos dados.';
  return erros;
}
