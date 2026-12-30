/** Monta o link que abre a conversa com a mensagem pronta. */
export function linkWhatsApp(numero: string, mensagem: string): string {
  if (!/^\d{12,13}$/.test(numero)) {
    throw new Error(`Número de WhatsApp inválido: "${numero}". Use só dígitos, com país e DDD.`);
  }
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

/** Formata um número brasileiro para leitura. */
export function formatarWhatsApp(numero: string): string {
  const partes = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(numero);
  return partes ? `(${partes[1]}) ${partes[2]}-${partes[3]}` : numero;
}
