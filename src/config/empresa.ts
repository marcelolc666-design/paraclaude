export interface Empresa {
  nome: string;
  localidade: string;
  whatsapp: string | null;
  email: string | null;
  /** Endereço oficial, com https:// */
  site: string | null;
  logo: { src: string; largura: number; altura: number } | null;
  textosAprovados: boolean;
}

/** Dados oficiais. `null` indica informação pendente e bloqueia a publicação. */
export const empresa: Empresa = {
  nome: 'M.L. Consultoria Empresarial',
  localidade: 'São Paulo, SP. Atendimento em todo o Brasil.',
  whatsapp: '5511958246333',
  email: null,
  site: 'https://mlconsultoriaempresarial.com.br',
  logo: { src: '/logo.png', largura: 900, altura: 211 },
  textosAprovados: false,
};
