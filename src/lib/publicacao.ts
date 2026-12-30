import type { Empresa } from '../config/empresa';

/** Lista, em linguagem simples, o que impede o site de ir ao ar. */
export function listarPendencias(empresa: Empresa): string[] {
  const pendencias: string[] = [];
  if (!empresa.logo) pendencias.push('arquivo da logomarca');
  if (!empresa.whatsapp) pendencias.push('WhatsApp');
  if (!empresa.email) pendencias.push('e-mail institucional');
  if (!empresa.site) pendencias.push('domínio');
  if (!empresa.textosAprovados) pendencias.push('aprovação dos textos');
  return pendencias;
}
