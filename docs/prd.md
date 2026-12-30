# PRD: site institucional da M.L. Consultoria Empresarial

> **Status:** aprovado em 30/12/2026, exceto FR16 (PAC), em avaliação · **Fonte:** `docs/brief.md`
>
> **[P]** marca uma proposta feita neste PRD, que não veio do briefing e precisa da sua aprovação.

## 1. Objetivos e contexto

### Objetivos
- Dar à M.L. uma presença digital profissional e confiável
- Explicar com clareza os três serviços e o Método M.L. 360°
- Posicionar a empresa como especialista em rentabilidade e estratégia comercial para a indústria de alimentos
- Transformar visitantes em contatos comerciais qualificados

### Contexto
A M.L. Consultoria Empresarial atua em estratégia comercial, rentabilidade e inteligência de dados, com foco inicial na indústria fabricante de alimentos. O público são proprietários, diretores e gestores comerciais e financeiros. O site precisa transmitir autoridade sem exagerar: não há, por enquanto, cases, números ou depoimentos autorizados.

### Histórico
| Data | Versão | Descrição | Autor |
|---|---|---|---|
| 30/12/2026 | 0.1 | Primeira versão | PM (Claude) |
| 30/12/2026 | 1.0 | PRD aprovado; proposta de incluir o PAC (FR16) | PM (Claude) |

## 2. Requisitos

### Funcionais
- **FR1:** O site tem as páginas Início, Quem somos, Soluções, Método M.L. 360°, Segmentos atendidos, Contato e Política de Privacidade.
- **FR2:** Todas as páginas compartilham cabeçalho com a logomarca e o menu, e rodapé com contatos e link para a Política de Privacidade.
- **FR3:** O Início apresenta a proposta de valor, o resumo das soluções e a chamada para contato.
- **FR4:** Quem somos apresenta a empresa, a missão, a visão e os valores.
- **FR5:** Soluções detalha os três serviços: diagnóstico de rentabilidade, reestruturação comercial, e inteligência comercial e performance.
- **FR6:** Método M.L. 360° apresenta as seis etapas em ordem.
- **FR7:** Segmentos atendidos apresenta a indústria fabricante de alimentos e permite incluir outros segmentos no futuro.
- **FR8:** "Solicite um diagnóstico" é o botão principal em todo o site e leva ao formulário. "Fale com a M.L." é o secundário e abre o WhatsApp. **[P]** (padroniza os botões divergentes do briefing)
- **FR9:** O formulário tem nome, empresa, cargo, e-mail corporativo, telefone/WhatsApp, segmento, principal desafio e mensagem.
- **FR10:** São obrigatórios nome, empresa, principal desafio e pelo menos um meio de contato (e-mail ou telefone). **[P]**
- **FR11:** O formulário mostra um aviso de privacidade e exige consentimento antes do envio.
- **FR12:** O envio válido chega à M.L. por e-mail, e o visitante vê uma confirmação. Em caso de falha, vê um erro claro, não perde o que digitou e recebe o WhatsApp como alternativa. **[P]**
- **FR13:** O formulário tem proteção contra envios automáticos. **[P]**
- **FR14:** O site mede visitas, envios de formulário e cliques no WhatsApp com o Google Analytics 4, somente após o visitante aceitar os cookies de medição. **[P]** (a exigência de aceite)
- **FR15:** Cada página tem título e descrição próprios para o Google, e o site oferece sitemap e é compatível com o Search Console.
- **FR16 (em avaliação):** O site apresenta o PAC, Programa de Acolhimento ao Colaborador, em página própria voltada a empresas, conforme as regras da seção 6 de `docs/architecture.md`.

### Não funcionais
- **NFR1:** Funciona em celular, tablet e computador.
- **NFR2:** Usa HTTPS em todas as páginas.
- **NFR3:** Atende ao WCAG 2.1 nível AA. **[P]**
- **NFR4:** Obtém nota mínima de 90 em Desempenho, Acessibilidade e SEO no Lighthouse, em modo celular. **[P]**
- **NFR5:** Textos, contatos e segmentos ficam separados do código visual, para facilitar a atualização.
- **NFR6:** Coleta somente os dados do formulário necessários ao contato, conforme a LGPD, e não os expõe em registros técnicos nem no Analytics.
- **NFR7:** Nenhuma informação provisória ou inventada pode ir ao ar.

### Restrições de conteúdo
- **CON1:** Não publicar resultados numéricos, depoimentos, certificações ou clientes sem comprovação.
- **CON2:** Não apresentar o colaborador como sócio.
- **CON3:** Preservar a composição original da logomarca.
- **CON4:** Não apresentar a M.L. como consultoria generalista.

## 3. Experiência e design

- **Visão:** sóbria, moderna e premium, com muito espaço em branco e leitura fácil.
- **Navegação:** menu simples; o contato fica a um clique em qualquer página.
- **Marca:** cores e tipografia derivam da logomarca oficial. Até ela chegar, o site usa um estilo provisório, apenas para desenvolvimento.
- **Imagens:** indústria de alimentos, gestão e análise de dados. Sem apertos de mão nem clichês corporativos.
- **Plataforma:** web responsiva, em português. **[P]** (o idioma)

## 4. Premissas técnicas

A escolha das ferramentas cabe ao `@architect`, dentro destas premissas **[P]**:

- **Repositório:** único, este.
- **Arquitetura:** site estático ou pré-renderizado, com uma única função de servidor para o formulário. É mais rápido, barato e simples de manter. Não há login nem banco de dados na primeira versão.
- **Testes:** unitários para a validação do formulário e de ponta a ponta para navegação, formulário e acessibilidade.
- **Segredos:** chaves de serviços ficam em variáveis de ambiente, nunca no repositório.

## 5. Fora da primeira versão

Blog, cases e depoimentos, outros idiomas, novos segmentos, campanhas pagas, painel de edição de conteúdo e CRM.

## 6. Épicos

| Épico | Entrega |
|---|---|
| **1. Site institucional** | Todas as páginas navegáveis, com conteúdo e visual |
| **2. Contato e publicação** | Formulário, WhatsApp, privacidade, medição e site no ar |

### Épico 1: site institucional

**1.1 Base do site e página inicial**
Como visitante, quero entender logo o que a M.L. faz, para decidir se vale continuar.
1. O projeto roda localmente, com lint, verificação de tipos, testes e build funcionando.
2. O cabeçalho, o menu e o rodapé funcionam em celular e computador.
3. O Início mostra a proposta de valor, os três serviços e os dois botões.
4. Contatos e textos vêm de arquivos de conteúdo, não do código visual.
5. A publicação é bloqueada enquanto houver dados provisórios.

**1.2 Quem somos**
Como decisor, quero conhecer a empresa, para avaliar sua credibilidade.
1. A página mostra a apresentação, a missão, a visão e os sete valores do briefing.
2. O conteúdo respeita CON1, CON2 e CON4.

**1.3 Soluções e Método M.L. 360°**
Como decisor, quero entender os serviços e a forma de trabalho, para saber se resolvem meu problema.
1. Soluções detalha os três serviços com seus itens.
2. O Método mostra as seis etapas em ordem, legíveis no celular.
3. As duas páginas levam ao contato.

**1.4 Segmentos atendidos**
Como gestor da indústria de alimentos, quero ver que a M.L. conhece meus desafios, para confiar na abordagem.
1. A página trata de preços, rentabilidade, clientes, canais e eficiência na indústria de alimentos.
2. Um novo segmento pode ser incluído só com conteúdo.

**1.5 Página do PAC (em avaliação, depende de FR16)**
Como responsável por RH ou saúde ocupacional, quero conhecer o PAC, para avaliar se serve à minha empresa.
1. A página e a faixa no Início cumprem as regras da seção 6 da arquitetura.
2. O botão abre o WhatsApp com mensagem própria sobre o PAC.
3. A página não carrega medição, mesmo após o aceite.

### Épico 2: contato e publicação

**2.1 Política de Privacidade e aceite de cookies**
Como visitante, quero saber como meus dados são usados, para decidir se os forneço.
1. A política descreve os dados coletados, a finalidade, a retenção e como exercer direitos da LGPD.
2. O visitante pode aceitar ou recusar a medição com a mesma facilidade, e mudar a escolha depois.
3. O texto fica marcado como pendente até a aprovação da M.L., de preferência com revisão jurídica.

**2.2 Formulário de contato e WhatsApp**
Como decisor interessado, quero pedir um diagnóstico com facilidade, para iniciar a conversa.
1. O formulário cumpre FR9 a FR13.
2. O botão do WhatsApp abre a conversa no número oficial.
3. Testes cobrem envio válido, campos inválidos, falta de consentimento e falha no envio.

**2.3 SEO e medição**
Como M.L., quero ser encontrada no Google e saber o que gera contatos, para melhorar o site.
1. Cada página cumpre FR15.
2. As medições de FR14 só começam após o aceite e não incluem dados pessoais.

**2.4 Publicação**
Como M.L., quero o site no ar no meu domínio, para divulgá-lo.
1. O site abre no domínio oficial com HTTPS.
2. NFR3 e NFR4 são verificados no site publicado.
3. Um envio real do formulário chega ao e-mail da M.L.
4. Os textos finais foram aprovados pela M.L.

## 7. O que falta, e quando

| Item | Necessário para |
|---|---|
| Arquivo da logomarca, a mesma do PAC | Visual final (1.1) |
| Fotografias | Visual final (épico 1) |
| WhatsApp, e-mail e endereço ou cidade | Contato (2.2) e publicação |
| O diagnóstico é gratuito ou pago? Quem responde, e em que prazo? | Texto do formulário (2.2) |
| Abrangência de atendimento | Textos finais |
| Domínio e hospedagem | Publicação (2.4) |
| Prazo, orçamento e meta de contatos por mês | Planejamento; não bloqueiam o início |

## 8. Verificação do PRD

O `pm-checklist` formal ainda não foi executado; será após a sua revisão.

## 9. Próximos passos

- **`@ux-design-expert`:** a partir deste PRD e da logomarca, definir o estilo visual e o layout das páginas.
- **`@architect`:** a partir deste PRD, criar `docs/architecture.md` com ferramentas, hospedagem e envio do formulário.
- **`@sm`, `@po` e `@dev`:** criar, validar e implementar as stories na ordem acima.
