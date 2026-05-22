# Gestão do Projeto e Ciclo de Desenvolvimento

> **Como preencher:** registre aqui como o projeto é gerenciado — onde o trabalho vive, como está organizado e como o time opera no dia a dia. Qualquer pessoa que entre no projeto deve conseguir entender o fluxo de trabalho lendo este documento.
> **Caminho:** `02-systems/{sistema}/management/project-management.md`

---

## Plataforma de Gestão

**Plataforma:** Ainda não definida

**URL / Acesso:** Ainda não definido

**Como solicitar acesso:** Não aplicável no momento, pois a gestão está sendo conduzida de forma individual

---

## Modelo de Organização do Trabalho

| Nível | Nome utilizado | O que representa | Exemplo |
|---|---|---|---|
| 1 — mais alto | Épico | Conjunto grande de funcionalidades ligadas a um objetivo de negócio | Vitrine pública de animais |
| 2 | Feature | Funcionalidade completa dentro de um épico | Lista de animais disponíveis |
| 3 | PBI / Story | Entrega pequena, implementável em um ciclo curto | Exibir card de animal na lista |
| 4 — mais baixo | Tarefa técnica | Atividade técnica dentro de um PBI | Criar componente visual do card |

---

## Tamanho e Critérios de um PBI

**Tamanho máximo:** Um PBI deve caber em até 1 dia de trabalho de uma pessoa só, ou no máximo em uma sprint curta sem depender de tarefas muito grandes.

**Um bom PBI deve:**
- Ter um critério de aceite claro e verificável
- Poder ser desenvolvido e testado de forma independente
- Ser pequeno o suficiente para caber em um ciclo
- Ter valor de negócio ou técnico identificável

**Um PBI deve ser quebrado quando:**
- Envolver mais de uma responsabilidade principal
- Depender de outra entrega para poder ser validado
- Exigir mais de um dia de implementação contínua
- Misturar regras de negócio com várias telas ou fluxos diferentes

---

## Modelo de Desenvolvimento

**Metodologia:** Scrum

**Duração do ciclo:** Sprints curtas

**Início do ciclo:** A definir conforme a organização pessoal do projeto

---

## Cerimônias e Rituais

| Cerimônia | Frequência | Duração | Objetivo |
|---|---|---|---|
| Planning | A cada sprint | Curta | Planejar o que será entregue no ciclo |
| Refinamento | Quando necessário | Curta | Ajustar e detalhar os próximos itens |
| Review | Ao final do ciclo | Curta | Validar o que foi concluído |
| Retrospectiva | Ao final do ciclo | Curta | Revisar aprendizados e melhorias |

---

## Fluxo de Status

| Status | Descrição | Quem move para cá |
|---|---|---|
| Backlog | Item criado, mas ainda não iniciado | Responsável pelo projeto |
| Em desenvolvimento | Item em construção | Responsável pelo projeto |
| Em validação | Item pronto para revisão e teste | Responsável pelo projeto |
| Concluído | Item validado e finalizado | Responsável pelo projeto |

---

## Definição de Pronto (Definition of Done)

- Código implementado e funcionando conforme o critério de aceite
- Testes executados e sem falhas conhecidas
- Fluxo validado na prática pelo responsável do projeto
- Documentação atualizada quando houver impacto no contexto do produto
- Entrega consistente com a prioridade definida para o projeto

---

## Acompanhamento e Monitoramento

**Responsável pelo acompanhamento:** O próprio responsável pelo projeto

**Métricas acompanhadas:**

| Métrica | O que mede | Onde é acompanhada | Frequência |
|---|---|---|---|
| Itens entregues por sprint | Quantidade de entregas concluídas no ciclo | Quadro de gestão do projeto | A cada sprint |
| Lead time interno | Tempo entre iniciar e concluir um item | Histórico de tarefas | Semanalmente |
| Pendências abertas | Quantidade de itens ainda não concluídos | Backlog | A cada revisão |

**Reporte para stakeholders:** O acompanhamento será feito de forma simples e direta, sem reporte formal para equipe maior. Quando necessário, o progresso pode ser comunicado por atualização de status e demonstração das entregas concluídas.

---

## Prioridades de Entrega

A primeira prioridade do projeto é entregar a vitrine pública de animais. Essa decisão garante que o valor principal do sistema apareça cedo, permitindo consultar os animais disponíveis antes de expandir as funcionalidades administrativas e de suporte ao cadastro.