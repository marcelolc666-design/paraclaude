export interface Empresa {
  nome: string;
  localidade: string;
  whatsapp: string | null;
  email: string | null;
  /** Endereço oficial, com https:// */
  site: string | null;
  logo: { src: string; largura: number; altura: number } | null;
  /** Quem responde pelos dados pessoais, para a Política de Privacidade. */
  responsavel: { nome: string; cnpj: string | null } | null;
  textosAprovados: boolean;
  politicaAprovada: boolean;
}

/** Dados oficiais. `null` indica informação pendente e bloqueia a publicação. */
export const empresa: Empresa = {
  nome: 'M.L. Consultoria Empresarial',
  localidade: 'São Paulo, SP. Atendimento em todo o Brasil.',
  whatsapp: '5511958246333',
  email: 'contato@mlconsultoriaempresarial.com.br',
  site: 'https://mlconsultoriaempresarial.com.br',
  logo: { src: '/logo.png', largura: 900, altura: 211 },
  responsavel: null,
  textosAprovados: true,
  politicaAprovada: false,
};
