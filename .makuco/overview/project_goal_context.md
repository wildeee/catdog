# Objetivo do Projeto

## Identificação do Sistema

**Nome do sistema:** CatDog do Wilde

**Status:** Em desenvolvimento

**Repositório de código:** Não definido ainda

**Última atualização:** 2026-05-22 — Makuco

### Ambientes

| Ambiente | URL |
|---|---|
| Desenvolvimento | Não definido ainda |
| Homologação | Não definido ainda |
| Produção | Não definido ainda |

---

## Problema a Ser Resolvido

**Situação atual:** A divulgação de animais para adoção acontece de forma dispersa e manual, principalmente por redes sociais. Isso dificulta manter um local único e organizado para expor os animais disponíveis, acompanhar cadastros e centralizar os contatos de interessados e doadores.

**Causa raiz:** Não existe uma plataforma própria para organizar os animais disponíveis para adoção, os dados dos doadores e os contatos relacionados. A dependência de redes sociais torna o processo pouco estruturado e difícil de administrar no dia a dia.

**Impacto:** O responsável pelo projeto gasta mais tempo organizando informações e respondendo contatos manualmente. Visitantes têm dificuldade para encontrar animais disponíveis e acessar os dados corretos de contato. Pessoas interessadas em doar animais também não encontram um fluxo claro para solicitar o cadastro do animal.

---

## Objetivo do Projeto

**Onde devemos chegar com o projeto entregue:** O projeto será considerado bem-sucedido quando permitir que o sistema centralize a exposição de animais para adoção, organize os dados de doadores e facilite o contato entre interessados e responsáveis, com estes resultados concretos:

- Publicar e manter a lista de animais disponíveis para adoção de forma organizada.
- Permitir que visitantes visualizem os dados do doador e entrem em contato sem criar conta.
- Permitir que pessoas interessadas solicitem o cadastro de seus animais para doação.

---

## Visão Geral do Sistema

### Propósito

O CatDog do Wilde é um sistema para divulgar animais disponíveis para adoção, com foco em centralizar as informações em um único lugar. Ele substitui o uso desorganizado de redes sociais por uma página/site onde o visitante consegue visualizar os animais, acessar os dados de contato do doador e entender como prosseguir com o processo de adoção. O sistema também apoia o administrador na inclusão e manutenção dos animais cadastrados para doação.

### Público-Alvo e Usuários

**Perfil 1 — Administrador do sistema**
Descrição: é o responsável por manter o conteúdo do site, cadastrar e atualizar os animais disponíveis para adoção e registrar as informações dos doadores.
_O que faz e quando faz: cadastra novos animais, edita informações quando necessário e acompanha os contatos relacionados às doações.

**Perfil 2 — Visitante anônimo**
Descrição: pessoa que acessa o site sem login e deseja conhecer os animais disponíveis para adoção.
_O que faz e quando faz: navega pelas divulgações dos animais e consulta os dados do doador para entrar em contato diretamente, sem criar cadastro.

**Perfil 3 — Doador / interessado em cadastrar animal**
Descrição: pessoa que possui um animal para doação e entra em contato com o responsável pelo projeto para solicitar o cadastro.
_O que faz e quando faz: envia a solicitação de cadastro do animal e fornece as informações necessárias para que o administrador publique a doação.

### Contexto de Mercado e Posicionamento

**Contexto de mercado:** O sistema atua no contexto de adoção de animais, especialmente na divulgação de cães e gatos disponíveis para novos lares. Hoje esse tipo de divulgação costuma acontecer em redes sociais, grupos de mensagem e contatos informais, o que gera baixa organização e dificuldade de acompanhamento.

**Posicionamento:** O CatDog do Wilde se posiciona como um canal simples e centralizado para expor animais para adoção, sem exigir cadastro de visitantes. O foco é facilitar a visibilidade dos animais e encurtar o caminho entre divulgação e contato com o doador.

**Público-alvo de mercado:** O sistema se destina a pessoas físicas ou organizações pequenas que precisam divulgar animais para adoção e não possuem uma plataforma própria para isso.

### Contexto de Uso pelo Cliente

O sistema será usado como um ponto central de divulgação dos animais disponíveis para adoção. O administrador alimenta o site com as informações dos animais e dos doadores. O visitante acessa publicamente o conteúdo, visualiza os dados e encontra os contatos necessários para seguir com o processo fora do sistema. Não há fluxo de criação de conta para visitantes, porque a navegação deve ser totalmente aberta para consulta.

---

## Contexto de Negócio

**Sobre o negócio:** O projeto apoia uma iniciativa de adoção de animais, com foco em facilitar a exposição de cães e gatos que precisam de um novo lar. O valor principal está em reduzir a dependência de redes sociais para organizar esse tipo de divulgação.

**Domínio e segmento:** Adoção de animais / divulgação de animais para doação.

**Processo atual (como as pessoas fazem hoje):** Hoje a divulgação depende de redes sociais e da administração manual das informações. O responsável precisa publicar, atualizar e responder contatos em canais dispersos, sem uma área própria e organizada para consulta.

**Restrições e regras de negócio relevantes:** Visitantes do site não poderão criar cadastro nem login. O acesso será público e voltado apenas à visualização dos dados do administrador e dos doadores dos animais. O sistema deve concentrar a divulgação e o acesso às informações, sem transformar o visitante em usuário autenticado.

---

## Escopo Macro do Projeto

| # | Módulo / Epic | Prioridade |
|---|---|---|
| 1 | Cadastro e gestão de animais para doação | Alta |
| 2 | Exibição pública dos animais disponíveis | Alta |
| 3 | Divulgação dos dados de contato do doador | Alta |
| 4 | Solicitação de cadastro de animal por terceiros | Média |

---

## Escopo Negativo do Projeto

| O que não será feito | Motivo |
|---|---|
| Cadastro de usuários visitantes | Não faz parte do fluxo do produto; o acesso do visitante será público e sem login |
| Área autenticada para adotantes | O objetivo é apenas divulgar animais e contatos, sem gestão de conta para quem quer adotar |
| Gestão completa do processo de adoção dentro do sistema | O projeto foca em divulgação e contato, não em substituir toda a operação de adoção |

---

## Pessoas e Interesses (Stakeholders)

| Nome | Empresa / Área | Papel no Projeto |
|---|---|---|
| Wilde | Projeto CatDog do Wilde | Responsável pelo produto e administrador principal |
| Doador do animal | Externo | Fornece informações do animal e dados de contato para divulgação |
| Visitante anônimo | Público geral | Consulta os animais disponíveis e acessa os contatos para adoção |
