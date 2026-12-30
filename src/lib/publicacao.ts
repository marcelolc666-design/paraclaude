import type { Empresa } from '../config/empresa';

/** Lista, em linguagem simples, o que impede o site de ir ao ar. */
export function listarPendencias(empresa: Empresa): string[] {
  const pendencias: string[] = [];
  if (!empresa.logo) pendencias.push('arquivo da logomarca');
  if (!empresa.whatsapp) pendencias.push('WhatsApp');
  if (!empresa.email) pendencias.push('e-mail institucional');
  else if (!empresa.emailRecebeMensagens) pendencias.push('teste de recebimento do e-mail');
  if (!empresa.site) pendencias.push('domínio');
  if (!empresa.responsavel) pendencias.push('responsável pelos dados (CNPJ ou nome)');
  if (!empresa.textosAprovados) pendencias.push('aprovação dos textos');
  if (!empresa.politicaAprovada) pendencias.push('aprovação da Política de Privacidade');
  return pendencias;
}
