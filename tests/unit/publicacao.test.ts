import { describe, expect, it } from 'vitest';
import type { Empresa } from '@/config/empresa';
import { listarPendencias } from '@/lib/publicacao';

const completa: Empresa = {
  nome: 'Empresa',
  localidade: 'São Paulo, SP',
  whatsapp: '5511900000000',
  email: 'contato@example.com',
  site: 'https://example.com',
  logo: { src: '/logo.png', largura: 200, altura: 50 },
  textosAprovados: true,
};

describe('listarPendencias', () => {
  it('libera quando tudo está definido', () => {
    expect(listarPendencias(completa)).toEqual([]);
  });

  it.each([
    ['logo', null, 'arquivo da logomarca'],
    ['whatsapp', null, 'WhatsApp'],
    ['email', null, 'e-mail institucional'],
    ['site', null, 'domínio'],
    ['textosAprovados', false, 'aprovação dos textos'],
  ])('aponta %s pendente', (campo, valor, esperado) => {
    expect(listarPendencias({ ...completa, [campo]: valor })).toEqual([esperado]);
  });
});
