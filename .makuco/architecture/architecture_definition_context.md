# Definição de Arquitetura

## Padrão Arquitetural Adotado

**Padrão:** Monólito em camadas com áreas separadas por responsabilidade

**Justificativa:** O CatDog do Wilde é um sistema enxuto, com domínio bem delimitado e fluxo principal simples: exibição pública de animais e administração interna. Um monólito em camadas reduz complexidade operacional, facilita a entrega inicial e é suficiente para o tamanho atual do produto. A separação entre páginas públicas e área interna protegida atende ao contexto do sistema sem exigir microserviços ou uma arquitetura excessivamente sofisticada.

---

## Como o Sistema está Organizado

O sistema será organizado em uma aplicação única, com páginas públicas para visitantes e uma área interna protegida para o administrador. A camada de apresentação concentra as telas e rotas públicas, enquanto a área administrativa reúne as operações de cadastro, edição e remoção de animais e dados do doador. As regras de negócio ficam isoladas em serviços/casos de uso, e a persistência dos dados é tratada em uma camada própria de acesso a dados. A comunicação com serviços externos ficará restrita à integração com e-mail, usada para notificações e contato conforme o fluxo definido.

---

## Decisões Arquiteturais Importantes

| Decisão | O que foi decidido | Justificativa |
|---|---|---|
| Estrutura geral | Aplicação única com páginas públicas e área interna protegida | Simplifica a operação e atende ao fluxo real do produto, que separa apenas consulta pública e administração |
| Organização do código | Separação por responsabilidades entre apresentação, domínio/serviços e persistência | Facilita manutenção, evita mistura de regra de negócio com interface e melhora a clareza para evolução futura |
| Integração externa | Uso de e-mail como integração externa principal | Suporta o contato e a notificação relacionados às solicitações sem ampliar desnecessariamente o escopo |
| Hospedagem | Execução em nuvem | Favorece disponibilidade, acesso remoto e implantação mais simples do sistema |

---

## Diagramas

**C1 — Contexto:** `architecture/diagrams/c4/c1-context.png` — visão do sistema no ecossistema

**C2 — Containers:** `architecture/diagrams/c4/c2-containers.png` — principais blocos e tecnologias

**C3 — Componentes:** `architecture/diagrams/c4/c3-components.png` — organização interna

---

> **Lembrete:** este documento descreve a intenção arquitetural. Quando houver divergência entre o que está aqui e o que está no código, o código deve ser corrigido — ou este documento deve ser atualizado com um ADR justificando a mudança.