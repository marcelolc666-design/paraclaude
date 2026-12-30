import { contato } from '../content/contato';
import { validarContato, type DadosContato } from '../lib/contato';

const formulario = document.querySelector<HTMLFormElement>('#formulario-contato');
const sucesso = document.querySelector<HTMLElement>('#sucesso-envio');
const falha = document.querySelector<HTMLElement>('#falha-envio');
const campos: (keyof DadosContato)[] = ['nome', 'empresa', 'email', 'telefone', 'desafio', 'consentimento'];

function mostrarErros(form: HTMLFormElement): boolean {
  const dados = new FormData(form);
  const texto = (nome: string) => String(dados.get(nome) ?? '');
  const erros = validarContato({
    nome: texto('nome'),
    empresa: texto('empresa'),
    email: texto('email'),
    telefone: texto('telefone'),
    desafio: texto('desafio'),
    consentimento: dados.has('consentimento'),
  });
  let primeiro: HTMLElement | null = null;
  for (const nome of campos) {
    const campo = document.getElementById(nome)!;
    document.getElementById(`erro-${nome}`)!.textContent = erros[nome] ?? '';
    campo.removeAttribute('aria-invalid');
    if (erros[nome]) {
      campo.setAttribute('aria-invalid', 'true');
      primeiro ??= campo;
    }
  }
  primeiro?.focus();
  return primeiro === null;
}

if (formulario && sucesso && falha) {
  // Com JavaScript, as mensagens próprias substituem as do navegador.
  formulario.noValidate = true;
  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    falha.textContent = '';
    if (!mostrarErros(formulario)) return;

    const botao = formulario.querySelector('button')!;
    botao.disabled = true;
    try {
      const corpo = new URLSearchParams();
      new FormData(formulario).forEach((valor, nome) => corpo.append(nome, String(valor)));
      const resposta = await fetch('/', { method: 'POST', body: corpo });
      if (!resposta.ok) throw new Error(`Envio recusado: ${resposta.status}`);
      formulario.reset();
      formulario.hidden = true;
      sucesso.hidden = false;
      sucesso.focus();
    } catch {
      falha.textContent = contato.falha;
    } finally {
      botao.disabled = false;
    }
  });
}
