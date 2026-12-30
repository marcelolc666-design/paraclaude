import { describe, expect, it } from 'vitest';
import { validarContato, type DadosContato } from '@/lib/contato';

const valido: DadosContato = { nome: 'Ana', empresa: 'Alimentos X', email: 'ana@example.com', telefone: '', desafio: 'Outro', consentimento: true };

describe('validarContato', () => {
  it('aceita só e-mail, só telefone ou os dois', () => {
    expect(validarContato(valido)).toEqual({});
    expect(validarContato({ ...valido, email: '', telefone: '(11) 90000-0000' })).toEqual({});
    expect(validarContato({ ...valido, telefone: '+55 11 90000-0000' })).toEqual({});
  });

  it.each<[keyof DadosContato, Partial<DadosContato>]>([
    ['nome', { nome: '  ' }],
    ['empresa', { empresa: '' }],
    ['email', { email: '', telefone: '' }],
    ['email', { email: 'ana@empresa' }],
    ['email', { email: 'ana@empresa', telefone: '11900000000' }],
    ['telefone', { telefone: '90000-0000' }],
    ['telefone', { telefone: 'ligar depois' }],
    ['desafio', { desafio: '' }],
    ['consentimento', { consentimento: false }],
  ])('aponta erro só em %s', (campo, mudanca) => {
    expect(Object.keys(validarContato({ ...valido, ...mudanca }))).toEqual([campo]);
  });
});
