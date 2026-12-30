import { describe, expect, it } from 'vitest';
import type { Empresa } from '@/config/empresa';
import { listarPendencias } from '@/lib/publicacao';

const completa: Empresa = {
  nome: 'Empresa',
  localidade: 'São Paulo, SP',
  whatsapp: '5511900000000',
  email: 'contato@example.com',
  emailRecebeMensagens: true,
  site: 'https://example.com',
  logo: { src: '/logo.png', largura: 200, altura: 50 },
  responsavel: { nome: 'Empresa', cnpj: null },
  textosAprovados: true,
  politicaAprovada: true,
};

describe('listarPendencias', () => {
  it('libera quando tudo está definido', () => {
    expect(listarPendencias(completa)).toEqual([]);
  });

  it.each([
    ['logo', null, 'arquivo da logomarca'],
    ['whatsapp', null, 'WhatsApp'],
    ['email', null, 'e-mail institucional'],
    ['emailRecebeMensagens', false, 'teste de recebimento do e-mail'],
    ['site', null, 'domínio'],
    ['responsavel', null, 'responsável pelos dados (CNPJ ou nome)'],
    ['politicaAprovada', false, 'aprovação da Política de Privacidade'],
    ['textosAprovados', false, 'aprovação dos textos'],
  ])('aponta %s pendente', (campo, valor, esperado) => {
    expect(listarPendencias({ ...completa, [campo]: valor })).toEqual([esperado]);
  });
});
