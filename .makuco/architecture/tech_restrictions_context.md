# Restrições e Decisões Técnicas

> **Como preencher:** registre aqui o que não deve ser usado neste projeto e por quê. Restrições sem justificativa são ignoradas — registre o motivo com clareza.
> **Caminho:** `02-systems/{sistema}/architecture/tech-restrictions.md`

---

## Tecnologias Proibidas

| O que não usar | Motivo | Alternativa recomendada |
|---|---|---|
| Bibliotecas pagas | O projeto deve evitar custos adicionais de licença e manter a solução viável com recursos gratuitos | Bibliotecas open source e gratuitas |
| Soluções excessivamente complexas | O sistema precisa ser simples de manter, com baixo custo operacional e curva de aprendizado reduzida | Implementações diretas e componentes enxutos |

---

## Restrições de Ambiente

| Restrição | Descrição | Impacto no projeto |
|---|---|---|
| Hospedagem em nuvem | O sistema será executado em ambiente cloud | Exige configuração compatível com deploy remoto e acesso via internet |
| Execução em Docker | Toda a solução deve ser empacotada em containers | Facilita padronização de ambiente e implantação |
| Acesso público sem cadastro | Visitantes não podem criar conta para navegar no site | Elimina fluxos de registro e simplifica a área pública |

---

## Restrições de Segurança e Compliance

| Requisito | Descrição | Como é atendido |
|---|---|---|
| Área interna protegida | Apenas o administrador deve acessar funções de manutenção do sistema | A área administrativa deve exigir autenticação e controle de acesso |
| Navegação pública sem autenticação | Visitantes devem consultar o conteúdo sem login | As páginas públicas ficam abertas e sem necessidade de criação de conta |

---

## Decisões Tomadas e Não Reverter

| Decisão | Contexto | Por que não reverter |
|---|---|---|
| Stack principal definida em Vue, Vuetify, Node.js, TypeScript, MongoDB e Docker | Definida durante o contexto inicial do projeto | Reverter agora aumentaria o retrabalho e quebraria o alinhamento já estabelecido |
| Área pública sem cadastro de visitantes | Decisão funcional consolidada no objetivo e no escopo | Voltar atrás mudaria o fluxo central do produto e aumentaria complexidade sem necessidade |
| Uso de e-mail como integração externa | Definido como canal de contato e apoio às solicitações | Trocar o canal exigiria redesenho do fluxo de comunicação |
