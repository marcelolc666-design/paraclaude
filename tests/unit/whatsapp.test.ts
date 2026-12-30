import { describe, expect, it } from 'vitest';
import { formatarWhatsApp, linkWhatsApp } from '@/lib/whatsapp';

describe('WhatsApp', () => {
  it('codifica a mensagem no link', () => {
    expect(linkWhatsApp('5511900000000', 'Olá & até já')).toBe('https://wa.me/5511900000000?text=Ol%C3%A1%20%26%20at%C3%A9%20j%C3%A1');
  });

  it.each(['', '+55 11 90000-0000', '11900000000'])('recusa o número "%s"', (numero) => {
    expect(() => linkWhatsApp(numero, 'Olá')).toThrow('inválido');
  });

  it('formata celular e telefone fixo', () => {
    expect(formatarWhatsApp('5511900000000')).toBe('(11) 90000-0000');
    expect(formatarWhatsApp('551130000000')).toBe('(11) 3000-0000');
  });
});
