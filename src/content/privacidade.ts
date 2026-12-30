import { empresa } from '../config/empresa';
import { formatarWhatsApp } from '../lib/whatsapp';

const { responsavel, nome, email, whatsapp } = empresa;
const controlador = responsavel
  ? `${responsavel.nome}${responsavel.cnpj ? `, CNPJ ${responsavel.cnpj}` : ''}`
  : `${nome} [pendente: CNPJ ou nome do responsável]`;
const canal = [email ?? '[pendente: e-mail institucional]', whatsapp && `WhatsApp ${formatarWhatsApp(whatsapp)}`].filter(Boolean).join(' ou ');

export const privacidade = {
  seo: {
    titulo: 'Política de Privacidade | M.L. Consultoria Empresarial',
    descricao: 'Como a M.L. Consultoria Empresarial usa e protege os dados enviados pelo site.',
  },
  titulo: 'Política de Privacidade',
  texto: 'O que fazemos com os dados que você envia por este site, em linguagem simples.',
  atualizacao: 'Versão de 30 de dezembro de 2026.',
  secoes: [
    { titulo: 'Quem é responsável pelos dados', textos: [`${controlador}. Para falar sobre seus dados: ${canal}.`] },
    {
      titulo: 'Quais dados recebemos',
      textos: [
        'Pelo formulário: nome, empresa, cargo, segmento, e-mail, telefone, principal desafio e mensagem. São obrigatórios apenas nome, empresa, desafio e uma forma de contato.',
        'Se você nos chamar pelo WhatsApp ou por e-mail, recebemos seu número ou endereço e o que você escrever.',
        'O serviço que hospeda o site pode registrar dados técnicos do acesso, como o endereço IP, para mantê-lo seguro e em funcionamento.',
        'Não envie informações de saúde, suas ou de colaboradores, por este site.',
      ],
    },
    {
      titulo: 'Para que usamos',
      textos: [
        'Usamos seus dados para responder ao contato, entender a necessidade da empresa e, se for o caso, preparar o diagnóstico e uma proposta. A base legal é o seu consentimento e, quando você pede um diagnóstico ou proposta, os procedimentos preliminares a um contrato.',
        'Não vendemos seus dados nem os usamos para enviar propaganda sem a sua autorização.',
      ],
    },
    {
      titulo: 'Quem mais tem acesso',
      textos: [
        'Usamos fornecedores para operar o site e responder aos contatos: Netlify, para hospedagem e formulário; Google, para e-mail; e WhatsApp, se você escolher esse canal. Eles podem guardar dados fora do Brasil.',
      ],
    },
    {
      titulo: 'Por quanto tempo guardamos',
      textos: [
        'Se o contato não virar contrato, apagamos os dados em até 12 meses depois da última conversa. Podemos guardá-los por mais tempo quando a lei exigir.',
      ],
    },
    {
      titulo: 'Seus direitos',
      textos: [
        `Você pode pedir a confirmação do uso, o acesso, a correção, a portabilidade ou a exclusão dos seus dados, e retirar seu consentimento a qualquer momento. Basta escrever para ${canal}.`,
        'Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).',
      ],
    },
    { titulo: 'Cookies', textos: ['Este site não usa cookies de publicidade nem de medição.'] },
    { titulo: 'Mudanças nesta política', textos: ['Se esta política mudar, a nova versão será publicada nesta página, com a data.'] },
  ],
};
