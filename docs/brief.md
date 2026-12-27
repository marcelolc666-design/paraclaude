# Briefing do projeto: Programa de Acolhimento ao Colaborador Alcoolista

> **Status:** rascunho para revisão · **Data:** 27/12/2026 · **Nome provisório**
>
> **Como ler:** itens com **[Definido]** vieram do solicitante. Itens com **[Proposta]** são sugestões a validar. Itens com **[Fonte n]** têm referência no Apêndice C. Metas numéricas sem fonte são propostas.

## 1. Resumo executivo

- **O que é [Definido]:** um programa institucional de acolhimento ao colaborador com problemas com álcool, apoiado por um software, oferecido a várias empresas.
- **Por onde começa [Definido]:** um canal sigiloso para o colaborador pedir ajuda.
- **Problema:** quem precisa de ajuda tende a se calar por medo de exposição, estigma ou demissão. A empresa, sem processo, costuma agir só depois de faltas, acidentes ou conflitos.
- **Proposta de valor [Proposta]:** o colaborador fala com um profissional de acolhimento sem que a empresa saiba quem ele é. A empresa recebe um programa pronto e apenas dados agregados.

## 2. Problema

### Situação atual
- O consumo abusivo de álcool atingia 17,1% dos adultos brasileiros em 2019, contra 13,1% em 2013, segundo a Pesquisa Nacional de Saúde [Fonte 1]. **Consumo abusivo não é o mesmo que dependência**; esse número não estima quantos colaboradores são alcoolistas.
- Material da Embrapa, citando a ABEAD, relaciona a dependência de álcool a absenteísmo, acidentes de trabalho, auxílio-doença e aposentadoria precoce [Fonte 2].

### Contexto jurídico
- A CLT prevê a "embriaguez habitual ou em serviço" como motivo de justa causa (art. 482, "f").
- Há decisões que aplicam a Súmula 443 do TST ao alcoolismo e presumem discriminatória a dispensa [Fonte 3]. O resultado varia: há decisões favoráveis à empresa, por exemplo quando ela ofereceu tratamento e o empregado recusou [Fonte 4].
- Desde 26/05/2026, a NR-1 exige que os fatores de risco psicossociais entrem no gerenciamento de riscos ocupacionais [Fonte 5]. **Não encontramos fonte que trate o álcool especificamente nessa norma**, portanto o produto não deve ser vendido como "adequação à NR-1" sem parecer jurídico.

### Por que as soluções atuais podem não bastar [Hipótese a validar]
- Programas de Apoio ao Empregado (PAE/EAP) já existem no Brasil, e alguns incluem álcool e outras drogas [Fonte 6]. São generalistas, e o colaborador pode não confiar no sigilo de um canal ligado à empresa.

## 3. Solução proposta

### Programa institucional (base) [Proposta]
1. Política de acolhimento e não retaliação, assinada pela direção da empresa
2. Fluxo de atendimento, encaminhamento e crise
3. Orientação para líderes e RH: o que observar, como abordar, o que nunca perguntar
4. Material de divulgação do canal

### Software (apoio) [Proposta]
Canal web, acessível pelo celular pessoal, em que o colaborador conversa com a equipe de acolhimento usando um código, sem informar nome, matrícula ou e-mail corporativo.

### Princípios inegociáveis [Proposta]
1. **A empresa nunca vê quem procurou o canal**, nem por tela, relatório, exportação ou suporte técnico.
2. **O programa acolhe e encaminha; não diagnostica nem trata.**
3. **Pedir ajuda não gera punição.**
4. **O colaborador decide** se, quando e com quem compartilhar sua identidade.
5. **Honestidade sobre limites:** o canal informa, antes da conversa, em que situações o sigilo pode ser quebrado, como risco grave à vida.

## 4. Usuários

| Perfil | Necessidade | Acesso no MVP |
|---|---|---|
| **Colaborador** (principal) | Falar sem se expor e saber o próximo passo | Conversa própria, por código |
| **Profissional de acolhimento** | Atender, registrar o mínimo e encaminhar | Conversas atribuídas a ele |
| **RH / saúde ocupacional da empresa** | Implantar o programa e mostrar que funciona | Só dados agregados |
| **Administrador da plataforma** | Cadastrar empresas e equipes | Cadastros, sem conteúdo das conversas |

Líderes e familiares ficam para fases seguintes.

## 5. Objetivos e métricas [Propostas a calibrar no piloto]

| Indicador | Meta inicial |
|---|---|
| Empresas no piloto | 2 a 3 |
| Primeira resposta humana em horário de atendimento | até 1 hora em 90% dos casos |
| Conversas que chegam a um encaminhamento ou orientação concreta | 60% |
| Colaboradores que dizem confiar no sigilo (pesquisa anônima) | 70% |
| Incidentes de identificação indevida | **zero** |

**Não usar como métrica:** número de "alcoolistas identificados", nem produtividade individual. Ambos incentivam vigilância.

## 6. Escopo do MVP: canal sigiloso

### Essencial
- **Entrada sem identificação:** link ou QR code da empresa, usado no aparelho pessoal, sem login corporativo.
- **Código de retorno:** permite retomar a conversa. Se for perdido, não há recuperação, e isso é avisado na hora.
- **Conversa por texto com pessoa real,** não com robô.
- **Botão de emergência sempre visível:** SAMU 192 e CVV 188. O canal avisa que não é serviço de emergência.
- **Aviso fora do horário,** com previsão de resposta e alternativas imediatas.
- **Encaminhamento:** CAPS AD, rede do SUS, grupos de apoio e, se o colaborador quiser, o médico do trabalho.
- **Painel do profissional:** fila, conversa, registro mínimo e protocolo de crise.
- **Painel da empresa:** só totais, ocultados quando o grupo for pequeno demais.
- **Saída rápida:** botão que fecha a tela, com nome discreto na aba.
- **Separação total entre empresas.**

### Fora do MVP
- Módulo de líderes e RH (o conteúdo existe em documento)
- Acompanhamento do tratamento e do retorno ao trabalho
- Diagnóstico, prontuário, teleconsulta ou prescrição
- Triagem ou resposta automática por IA
- Integração com ponto, folha ou sistema de RH
- Testes de alcoolemia
- Aplicativo em loja

### Critério de sucesso
Um piloto de 3 meses em que colaboradores usem o canal de forma voluntária, recebam resposta humana no prazo e nenhum seja identificado pela empresa.

## 7. Visão pós-MVP

- **Fase 2:** orientação e treinamento de líderes e RH
- **Fase 3:** acompanhamento voluntário e plano de retorno ao trabalho
- **Fase 4:** conteúdo de prevenção, apoio a familiares e outras substâncias

## 8. Considerações técnicas

A pilha tecnológica fica para o `@architect`. Requisitos que ela precisa atender:

- **Web responsiva,** leve, utilizável em celular simples e internet lenta
- **Acessibilidade** (meta: WCAG 2.1 AA) e linguagem simples
- **Coleta mínima:** não guardar IP, localização ou identificação do aparelho junto da conversa; sem ferramentas de rastreamento de terceiros
- **Criptografia** em trânsito e em repouso
- **Trilha de auditoria** de todo acesso às conversas
- **Isolamento por empresa** testado automaticamente
- **Retenção definida:** prazo e descarte a validar com jurídico e conselhos profissionais

### LGPD
- Informação sobre saúde é dado sensível e exige uma base legal do art. 11 [Fonte 7].
- O consentimento pede cautela na relação de emprego, por causa da subordinação, e o legítimo interesse não se aplica a dado sensível [Fonte 7].
- A base "tutela da saúde" se restringe a profissionais e serviços de saúde ou autoridade sanitária [Fonte 7]. Isso favorece uma **equipe de acolhimento formada por profissionais de saúde, independente do RH**.
- **Conversa sem nome não é automaticamente anônima.** O conteúdo pode identificar a pessoa, então deve ser tratada como dado pessoal.
- Recomenda-se um Relatório de Impacto à Proteção de Dados antes do piloto.

## 9. Restrições e premissas

- **Orçamento, prazo e equipe:** não informados.
- **Premissa 1:** haverá profissionais habilitados para atender. **Sem eles, o canal não deve ser lançado.**
- **Premissa 2:** as empresas aceitam não ter acesso a dados individuais.
- **Premissa 3:** a empresa contratante paga; para o colaborador é gratuito.

## 10. Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Identificação indireta em empresa pequena | Quebra de confiança, dano ao colaborador | Mínimo de colaboradores por empresa e ocultação de grupos pequenos |
| Pedido de ajuda em crise sem ninguém disponível | Risco à vida | Emergência sempre visível, horário claro, protocolo de crise |
| Empresa pressiona por nomes | Perda do propósito | Proibição em contrato e impossibilidade técnica |
| Uso do programa para justificar demissões | Dano e risco jurídico | Política de não retaliação e revisão trabalhista |
| Baixa adesão por desconfiança | Produto sem uso | Divulgação clara do sigilo e testes com usuários |
| Orientação inadequada | Dano à saúde | Protocolos validados por profissionais |

## 11. Perguntas em aberto

1. **Quem fará o acolhimento?** Equipe própria, parceiro de saúde ou profissionais contratados?
2. Qual o horário de atendimento?
3. Qual o porte e o setor das primeiras empresas? Já há alguma interessada?
4. Há orçamento e prazo?
5. Quem são os responsáveis jurídico, clínico e de proteção de dados?
6. Em quais situações o sigilo poderá ser quebrado, e quem decide?
7. Qual o nome do programa? Ele não deve expor o colaborador; evitar "alcoolista" na marca e na tela.

### A pesquisar
- Afastamentos por transtornos ligados ao álcool (CID F10) no INSS
- Regras de sigilo do médico do trabalho e dos conselhos profissionais
- Concorrentes de PAE/EAP: preços, sigilo e atendimento a álcool
- Entrevistas com pessoas em recuperação, RH e médicos do trabalho

## Apêndice C. Referências

Pesquisa inicial feita por resumos de busca. **Os documentos originais ainda precisam ser lidos e validados antes de uso externo.**

1. Estudo com dados da PNS 2013 e 2019 sobre consumo abusivo de álcool, localizado na busca nas bases SciELO; artigo exato a confirmar
2. Embrapa, *Programa Saber Viver*: https://ainfo.cnptia.embrapa.br/digital/bitstream/item/202082/1/Programa-saber-viver.pdf
3. CSJT/TRT-3, dispensa discriminatória e alcoolismo: https://www.csjt.jus.br/web/csjt/-/trt-da-3%C2%AA-regi%C3%A3o-mg-reconhece-dispensa-discriminat%C3%B3ria-de-trabalhador-diagnosticado-com-alcoolismo
4. TST, justa causa mantida após recusa de tratamento: https://www.tst.jus.br/-/mantida-justa-causa-de-dependente-qu%C3%ADmico-que-recusou-tratamento%C2%A0
5. MTE, perguntas e respostas GRO/PGR (maio de 2026): https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/manuais-e-publicacoes/2026/perguntas-e-respostas-gro-pgr-maio-2026
6. Optum, folheto do EAP: https://cdn-aem.optum.com/content/dam/optum3/optum/brazil/resources/fact_sheets/Folder_EAP.pdf
7. LGPD, arts. 11 a 13 comentados: https://www.aurum.com.br/blog/lgpd-comentada/art-11-a-13-lgpd/ · LGPD e NR-1: https://jus.com.br/artigos/113412/a-protecao-dos-dados-pessoais-do-trabalhador-frente-as-alteracoes-da-nr-01

## Próximos passos

1. Revisar este briefing e responder às perguntas 1 a 4
2. Validar os princípios com profissional de saúde e advogado
3. Passar ao `@pm` para o PRD (`docs/prd.md`), com foco no canal sigiloso
