# Arquitetura: site institucional da M.L. Consultoria Empresarial

> **Status:** rascunho para aprovação · **Data:** 30/12/2026 · **Base:** `docs/prd.md` (aprovado)
>
> Este repositório é público. Não registrar aqui e-mail pessoal, preços, dados de clientes nem domínio ainda não registrado.

## 1. Ponto de partida

Já existe uma versão 2 do site, feita em outra sessão: uma página única em HTML, com logomarca, textos, desenho da margem e botão de WhatsApp. Ela não está publicada.

**Decisão:** aproveitar o visual e os textos da versão 2 e completar o que falta para o PRD.

| PRD | Versão 2 | O que falta |
|---|---|---|
| Início, Soluções, Método, Segmentos, Quem somos, Contato | Seções de uma página | Separar em páginas |
| Política de Privacidade | Não tem | Criar |
| Formulário | Não tem; usa WhatsApp e e-mail | Criar |
| Medição com aceite | Não tem | Criar |
| Conteúdo separado do visual | Não | Separar |
| Celular e computador | Sim | Manter |

## 2. Decisões

| Tema | Escolha | Motivo | Alternativa descartada |
|---|---|---|---|
| Geração do site | **Astro**, com TypeScript | Gera HTML estático e reaproveita cabeçalho, rodapé e conteúdo entre páginas | HTML manual (repetição em sete páginas); Next.js (mais do que o necessário) |
| Hospedagem | **Netlify**, em projeto próprio | A página do PAC já está lá, então é uma ferramenta conhecida | Servidor próprio (manutenção) |
| Formulário | **Netlify Forms** | Recebe e avisa por e-mail, sem servidor nem banco de dados nossos | Função própria com serviço de e-mail (mais peças e chaves) |
| Antispam | Campo oculto e filtro da Netlify | Não incomoda o visitante | CAPTCHA, só se houver abuso |
| Medição | **Google Analytics 4**, carregado só após o aceite | FR14 | Carregar sempre |
| Testes | **Vitest** (validação) e **Playwright** com axe (navegação, formulário, acessibilidade) | Premissas do PRD | Só testes manuais |

O Netlify Forms guarda os envios na própria Netlify, provavelmente fora do Brasil. A Política de Privacidade deve informar isso. Antes da story 2.2, conferir os limites do plano, o prazo de retenção e como apagar envios.

## 3. Estrutura

```
src/
├── content/      # textos, soluções, etapas do método, segmentos, programas
├── config/       # contatos e dados da empresa
├── components/   # cabeçalho, rodapé, botões, formulário, aviso de cookies
├── layouts/      # base das páginas, com título e descrição
├── lib/          # validação do formulário e medição
├── pages/        # uma por página
└── styles/       # cores e tipografia
public/           # logomarca, fontes e imagens
tests/            # unit/ e e2e/
```

- Um segmento, serviço ou programa novo é um arquivo em `content/`.
- O build de produção falha se faltar um dado obrigatório ou houver texto marcado como provisório (NFR7).

## 4. Páginas

| Endereço | Página |
|---|---|
| `/` | Início |
| `/quem-somos` | Quem somos |
| `/solucoes` | Soluções |
| `/metodo` | Método M.L. 360° |
| `/segmentos` | Segmentos atendidos |
| `/programas/pac` | PAC (proposta da seção 6) |
| `/contato` | Contato |
| `/privacidade` | Política de Privacidade |

## 5. Identidade visual

Valores extraídos da versão 2:

| Uso | Valor |
|---|---|
| Azul-marinho, fundo e títulos | `#082545` |
| Verde, botões | `#107c65` |
| Dourado, destaque | `#c7a86a` |
| Fundo claro | `#f4f3ef` |
| Texto | `#263445` |
| Fonte | Montserrat, servida pelo próprio site |

A logomarca é a mesma do PAC, sem "Inteligência de Dados". O termo continua nos textos do site.

## 6. PAC no site [Proposta]

**É possível e recomendado, em página própria e separado dos serviços de rentabilidade.**

O PAC é o Programa de Acolhimento ao Colaborador. O público dele é o RH e a saúde ocupacional; o do site é o dono e o comercial. Misturar os dois como um quarto serviço enfraqueceria o posicionamento de especialista (CON4).

### Como aparece
- Item "Programas" no menu, com a página `/programas/pac`
- Uma faixa curta no Início, depois das soluções
- Botão "Falar sobre o PAC", com mensagem própria no WhatsApp
- Link para a página completa do PAC, que continua no endereço dela

### Regras
1. **Página para empresas, não para quem precisa de ajuda.** O site não recebe pedidos de acolhimento, e a página diz isso com clareza, indicando SAMU 192 e CVV 188.
2. **Sem prometer o que não existe.** Enquanto o canal não funcionar, o PAC aparece como programa em fase piloto, sem data de abertura.
3. **Sem promessas indevidas:** nada de diagnóstico, tratamento, sigilo absoluto, "adequação à NR-1" ou redução garantida de faltas.
4. **Sem o termo "alcoolista"** e sem expor colaboradores.
5. **Sem medição nesta página,** mesmo com aceite, para não associar um visitante a um tema de saúde. O formulário comum também não oferece o PAC como opção.
6. **O canal de acolhimento será outro sistema,** com endereço, dados e acesso separados deste site.

## 7. Segurança e privacidade

- HTTPS e cabeçalhos de segurança, incluindo política de conteúdo (CSP)
- Validação no navegador só ajuda o visitante; os dados recebidos são tratados como não confiáveis
- Nenhum dado do formulário vai para o Analytics ou para registros técnicos
- Nenhuma chave no repositório

## 8. Publicação

1. Cada mudança passa por lint, tipos, testes e build.
2. A Netlify gera uma prévia para sua avaliação, fora do Google.
3. A versão oficial só vai ao ar com a sua aprovação.
4. Se houver problema, volta-se à versão anterior na Netlify.

## 9. Riscos

| Risco | Tratamento |
|---|---|
| Arquivo original da logomarca não está no repositório | Obter antes da story 1.1 |
| Outra sessão continuar editando a versão 2 | Usar este repositório como fonte única |
| Limites do plano da Netlify | Conferir antes da story 2.2 |
| E-mail pessoal exposto no site | Usar e-mail do domínio próprio |
