# FEATURE-001 — Listagem de Animais para Adoção

---

## Grupo 1 — Identificação

**Feature:** FEATURE-001 — Listagem de Animais para Adoção
**Módulo:** MODULE-001 — Animais
**Status:** Rascunho
**Criado por:** Wilde Rossi — 2026-05-21
**Aprovado por:** _A preencher_

---

## Objetivo da Feature

A listagem de animais é a página principal de descoberta da plataforma CatDog. Ela permite que qualquer visitante — logado ou não — encontre cães e gatos disponíveis para adoção, filtrando por estado (UF), cidade e tipo de animal. Ao clicar em um card, o visitante acessa os detalhes do animal (incluindo carrossel de fotos) e os dados básicos do doador, reduzindo a fricção na jornada de adoção. Uma carga fictícia inicial (seed) garante conteúdo desde o primeiro acesso à plataforma.

---

## Grupo 2 — Contexto

### Quem Acessa

| Perfil / Permissão | Nível de acesso | Observação |
|---|---|---|
| Visitante anônimo | Leitura | Acesso público sem autenticação; pode navegar, filtrar e ver detalhes do doador (nome e cidade apenas) |
| Usuário autenticado | Leitura | Mesmos direitos do visitante anônimo nesta feature; funcionalidades adicionais fora do escopo |

---

### Premissas

- O banco de dados possui estrutura capaz de armazenar animais, doadores e fotos.
- O ambiente de desenvolvimento possui processo de seed executável pela equipe.
- As fotos dos animais do seed são imagens de domínio público ou geradas por IA, sem licença restritiva.
- A identidade visual (verde e branco) já está definida e será aplicada globalmente na plataforma.
- Não há requisito de SSR (Server-Side Rendering) obrigatório nesta fase.

---

### Dependências

| Dependência | Tipo | Status | Impacto se não resolvida |
|---|---|---|---|
| Modelo de dados de Animal (nome, tipo, sexo, idade, porte, cidade, UF, descrição, status, fotos) | Decisão técnica | Pendente | Bloqueia implementação da listagem e do seed |
| Modelo de dados de Doador (nome, cidade) | Decisão técnica | Pendente | Bloqueia a exibição de dados do doador na página de detalhes |
| Imagens para o seed | Recurso externo | Pendente | Bloqueia execução do processo de carga fictícia |

---

### Referências e Insumos

**Protótipo / Wireframe:**
- Arquivo local: _`specs/module_001_animais/feature_001_listagem_animais/assets/prototype-v1.png`_ (a criar)
- Link externo: _não disponível_

**Artefatos consultados:**
- Descrição inicial do produto fornecida pelo usuário em 2026-05-21

**Tabelas de banco de dados:** Animal, Doador, Foto — a definir conforme ERD
**MCPs utilizados:** _nenhum nesta feature_
**SKILLs utilizados:** _nenhum nesta feature_

---

## Grupo 3 — Comportamento

### Histórias de Usuário

---

#### HU-01 — Visualizar listagem pública de animais disponíveis

Como visitante (logado ou não), quero ver uma listagem de animais disponíveis para adoção, para que eu possa descobrir animais próximos a mim.

**Pode ser testada independentemente:** Acessar a página de listagem sem login e verificar se animais do seed aparecem nos cards.

**Cenários de aceite:**

1. **Dado** que existem animais com status "disponível" no banco, **quando** um visitante acessa a página de listagem sem autenticação, **então** todos os animais disponíveis são exibidos em cards com foto principal, nome, tipo, cidade, UF, idade e sexo.
2. **Dado** que existem animais com status "adotado" no banco, **quando** a listagem é exibida, **então** esses animais não aparecem para o visitante.

---

#### HU-02 — Filtrar animais por estado, cidade e tipo

Como visitante, quero filtrar a listagem por estado (UF), cidade e tipo de animal (cão ou gato), para que eu encontre apenas animais relevantes para minha localização e preferência.

**Pode ser testada independentemente:** Selecionar um filtro de tipo "gato" e verificar se somente gatos são exibidos.

**Cenários de aceite:**

1. **Dado** que existem cães e gatos disponíveis, **quando** o visitante seleciona "Gato" no filtro, **então** somente gatos aparecem na listagem.
2. **Dado** que o visitante selecionou o estado "PR", **quando** ele seleciona a cidade "Londrina", **então** somente animais de Londrina/PR aparecem.
3. **Dado** que nenhum animal atende à combinação de filtros selecionada, **quando** os filtros são aplicados, **então** a listagem exibe a mensagem "Nenhum animal encontrado com esses filtros."
4. **Dado** que filtros estão ativos, **quando** o visitante copia e acessa a URL em nova aba, **então** a listagem carrega com os mesmos filtros e resultado.

---

#### HU-03 — Visualizar detalhes do animal e dados do doador

Como visitante, quero clicar em um animal e ver seus detalhes completos com os dados do doador, para que eu possa iniciar o contato para adoção.

**Pode ser testada independentemente:** Clicar em um card e verificar se a página de detalhes exibe todas as informações esperadas.

**Cenários de aceite:**

1. **Dado** que o visitante está na listagem, **quando** ele clica em um card, **então** é direcionado para a página de detalhes com: nome, tipo, sexo, idade, porte, cidade, UF, descrição, carrossel de fotos, nome e cidade do doador.
2. **Dado** que o visitante acessa a URL de detalhes de um animal inexistente, **quando** a página carrega, **então** é exibida uma página de erro 404 amigável.

---

#### HU-04 — Navegar por fotos do animal em carrossel

Como visitante, quero navegar entre as fotos de um animal em carrossel, para que eu possa ver o animal de diferentes ângulos.

**Pode ser testada independentemente:** Acessar a página de detalhes de um animal com múltiplas fotos e navegar pelo carrossel.

**Cenários de aceite:**

1. **Dado** que o animal possui 4 fotos, **quando** o visitante clica em "próximo", **então** a próxima foto é exibida, e assim por diante ciclicamente.
2. **Dado** que o animal possui apenas 1 foto, **quando** a página de detalhes carrega, **então** o carrossel exibe a foto sem controles de navegação visíveis.
3. **Dado** que o visitante está em um dispositivo móvel, **quando** ele faz swipe no carrossel, **então** as fotos alternam conforme o gesto.

---

#### HU-05 — Acessar a plataforma em dispositivos móveis

Como visitante mobile, quero que a listagem e os detalhes do animal sejam exibidos corretamente no meu celular, para que eu possa adotar sem precisar de um computador.

**Pode ser testada independentemente:** Acessar a listagem em viewport de 375px e verificar o layout.

**Cenários de aceite:**

1. **Dado** que o visitante acessa em tela de 375px, **quando** a listagem carrega, **então** os cards são exibidos em coluna única sem sobreposição de elementos.
2. **Dado** que o visitante está em mobile, **quando** acessa o painel de filtros, **então** todos os campos estão visíveis e utilizáveis sem scroll horizontal.

---

#### HU-06 — Carga inicial fictícia de animais (seed)

Como membro da equipe, quero que o banco seja populado com animais fictícios ao inicializar o ambiente, para que a plataforma tenha conteúdo desde o primeiro acesso.

**Pode ser testada independentemente:** Executar o seed e verificar a quantidade e variedade de registros no banco.

**Cenários de aceite:**

1. **Dado** que o banco está vazio, **quando** o processo de seed é executado, **então** entre 20 e 50 animais são inseridos com cães e gatos distribuídos em ao menos 3 estados brasileiros, cada um com ao menos 1 foto e vinculado a um doador fictício.
2. **Dado** que o seed já foi executado, **quando** é executado novamente, **então** a quantidade de animais não aumenta e nenhum registro é duplicado.

---

### Regras de Negócio

- **RN-01:** Somente animais com status "disponível" aparecem na listagem pública. Animais com outros status (ex.: "adotado", "reservado") ficam ocultos.
- **RN-02:** O filtro de cidade é condicionado ao estado selecionado: apenas cidades com animais disponíveis no estado escolhido devem ser listadas.
- **RN-03:** O filtro de tipo de animal aceita somente os valores "cão" ou "gato". Não existem outros tipos na plataforma.
- **RN-04:** Os dados do doador exibidos para qualquer visitante limitam-se a nome e cidade. Informações de contato direto (e-mail, telefone) não são expostas nesta feature.
- **RN-05:** Um animal deve ter ao menos 1 foto cadastrada para aparecer na plataforma.
- **RN-06:** Os filtros ativos são refletidos nos parâmetros de URL (query string), mantendo a listagem compartilhável e compatível com o botão "Voltar" do navegador.

---

### Requisitos Funcionais

#### O que o sistema exibe ao ser acessado

Ao acessar a página de listagem, o visitante vê:
- Grade de cards de animais disponíveis, cada um com: foto principal, nome, tipo (cão/gato), cidade, UF, idade e sexo.
- Painel de filtros com os campos: Estado (UF), Cidade e Tipo de Animal.
- Se o banco tiver sido populado via seed, ao menos 20 animais aparecem distribuídos entre cães e gatos de múltiplos estados.
- Se o banco estiver vazio, é exibida mensagem informando que nenhum animal está disponível no momento.

#### Ações disponíveis

**Ação 1 — Aplicar filtros**

O visitante seleciona valores nos campos de filtro (Estado, Cidade, Tipo). A listagem é atualizada sem recarregar a página.

Regras condicionais:
- Se nenhum animal atende aos filtros → exibe "Nenhum animal encontrado com esses filtros."
- Se os filtros são limpos → a listagem retorna a exibir todos os animais disponíveis.
- Os filtros ativos são refletidos na URL automaticamente.

**Ação 2 — Clicar em um card de animal**

O visitante é direcionado para a página de detalhes do animal.

Regras condicionais:
- Se o animal existir → exibe detalhes completos e dados do doador.
- Se o animal não existir (URL inválida) → exibe página de erro 404 amigável.

**Ação 3 — Navegar no carrossel de fotos**

O visitante clica em "próximo" / "anterior" ou faz swipe para alternar entre as fotos.

Regras condicionais:
- Se o animal tiver mais de 1 foto → controles de navegação são exibidos e funcionais.
- Se o animal tiver apenas 1 foto → controles de navegação são ocultados ou desabilitados.

---

#### Validações e Restrições

- O campo Tipo de Animal aceita somente "cão" ou "gato" — valores fora desse conjunto não produzem resultados e a listagem exibe a mensagem de ausência.
- Nomes de animais muito longos são truncados com reticências no card sem quebrar o layout.
- O carrossel não exibe controles de navegação quando o animal tem apenas 1 foto.

---

#### Mensagens ao Usuário

| Condição | Mensagem |
|---|---|
| Filtros ativos sem resultados | 'Nenhum animal encontrado com esses filtros.' |
| Banco de dados sem animais disponíveis | 'Nenhum animal disponível no momento. Volte em breve!' |
| Página de detalhes com ID inexistente | 'Animal não encontrado.' (página 404 amigável) |

---

### Requisitos Não Funcionais

| ID | Tipo | Requisito | Critério mensurável |
|---|---|---|---|
| RNF-01 | Responsividade | A interface deve ser funcional em telas a partir de 320px de largura | Testável em viewports de 320px, 375px, 768px e 1280px sem overflow ou sobreposição |
| RNF-02 | Acessibilidade | Seguir WCAG 2.1 AA para componentes principais | Imagens com alt text, contraste mínimo 4,5:1, navegação por teclado nos filtros e carrossel |
| RNF-03 | Desempenho | Página de listagem carrega conteúdo principal rapidamente | Conteúdo visível em até 3 segundos em conexão 4G simulada |
| RNF-04 | SEO básico | Página com estrutura semântica indexável | Presença de título, meta description e tags semânticas HTML adequadas |
| RNF-05 | Compatibilidade | Funcionar nos navegadores modernos | Chrome, Firefox, Safari e Edge (últimas 2 versões) |

---

### O que Não Deve Ser Feito

- Esta feature não realiza cadastro de novos animais por usuários ou doadores.
- Esta feature não exibe formulário de solicitação de adoção nem chat com o doador.
- Esta feature não exibe e-mail ou telefone do doador para nenhum tipo de visitante.
- Esta feature não implementa filtros por raça, porte, sexo ou faixa etária.
- Esta feature não exibe animais com status diferente de "disponível" na listagem pública.
- Esta feature não inclui área administrativa para gerenciar animais ou doadores.
- Esta feature não implementa paginação ou scroll infinito (MVP usa volume controlado pelo seed).
- Esta feature não inclui upload de fotos por doadores.
- Esta feature não inclui notificações (e-mail, push) para novos animais.
- Esta feature não integra com APIs externas de mapas, CEP ou redes sociais.

---

## Grupo 4 — Validação

### Casos de Teste

| ID | Cenário | Entrada | Resultado esperado | Tipo |
|---|---|---|---|---|
| CT-01 | Acessar listagem sem login | Navegador sem sessão ativa | Listagem carrega com todos os animais disponíveis | Positivo |
| CT-02 | Filtrar por tipo "gato" | Tipo = "gato" | Somente gatos aparecem na listagem | Positivo |
| CT-03 | Filtrar por estado "MG" | Estado = "MG" | Somente animais de Minas Gerais aparecem | Positivo |
| CT-04 | Filtrar por estado + cidade | Estado = "PR", Cidade = "Londrina" | Somente animais de Londrina/PR aparecem | Positivo |
| CT-05 | Filtro com combinação sem resultados | Combinação inexistente | Mensagem "Nenhum animal encontrado com esses filtros." | Negativo |
| CT-06 | Compartilhar URL com filtros | URL com query string de filtros | Destinatário vê a mesma listagem filtrada | Positivo |
| CT-07 | Clicar em card válido | Clique em animal existente | Página de detalhes com todas as informações e dados do doador | Positivo |
| CT-08 | Acessar URL de animal inexistente | ID inválido na URL | Página 404 amigável | Negativo |
| CT-09 | Navegar no carrossel com múltiplas fotos | Animal com 4 fotos | Fotos alternam corretamente pelo clique e pelo swipe mobile | Positivo |
| CT-10 | Carrossel com foto única | Animal com 1 foto | Foto exibida sem controles de navegação visíveis | Borda |
| CT-11 | Nome de animal muito longo no card | Nome com 80+ caracteres | Texto truncado com reticências sem quebrar layout | Borda |
| CT-12 | Listagem em viewport 320px | Navegador com 320px de largura | Cards em coluna única, filtros acessíveis, sem overflow | Borda |
| CT-13 | Executar seed | Ambiente com banco vazio | Entre 20 e 50 animais inseridos com cães, gatos e ao menos 3 estados | Positivo |
| CT-14 | Executar seed duas vezes | Seed já executado anteriormente | Nenhum animal duplicado | Negativo |
| CT-15 | Listagem com banco vazio | Seed não executado | Mensagem "Nenhum animal disponível no momento." | Borda |

---

### Critérios de Aceite

**Comportamento e entrega:**
- [ ] CA-01: A página de listagem carrega sem exigir autenticação.
- [ ] CA-02: Somente animais com status "disponível" aparecem na listagem.
- [ ] CA-03: Cada card exibe foto principal, nome, tipo, cidade, UF, idade e sexo.
- [ ] CA-04: Os filtros (Estado, Cidade, Tipo) funcionam de forma combinada e atualizam a listagem sem recarregar a página.
- [ ] CA-05: O estado dos filtros é refletido nos parâmetros de URL.
- [ ] CA-06: Ao não haver resultados para os filtros aplicados, a mensagem "Nenhum animal encontrado com esses filtros." é exibida.
- [ ] CA-07: A página de detalhes exibe todas as informações do animal e os dados do doador (nome e cidade).
- [ ] CA-08: O carrossel de fotos permite navegar entre imagens e responde a swipe em dispositivos touch.
- [ ] CA-09: Com apenas 1 foto, os controles de navegação do carrossel são ocultados ou desabilitados.
- [ ] CA-10: A interface é funcional e sem sobreposição em viewports de 320px, 375px, 768px e 1280px.
- [ ] CA-11: O seed insere entre 20 e 50 animais com cães e gatos distribuídos em ao menos 3 estados, sendo idempotente.
- [ ] CA-12: Acessar URL de animal inexistente exibe página 404 amigável.

**Regressão:**
- [ ] Nenhuma feature anterior existe — primeiro módulo da plataforma.

**Qualidade de código (SonarQube):**
- [ ] Quality Gate aprovado sem bloqueadores
- [ ] Cobertura de testes: mínimo de 80% nas classes alteradas
- [ ] Zero issues de segurança (Severity: Blocker ou Critical)

---

### Critério de Sucesso da Feature

| Métrica | Baseline atual | Meta após entrega | Como será medida |
|---|---|---|---|
| Visitantes que acessam a listagem sem erros | 0 (plataforma nova) | 100% das visitas sem erro 5xx | Monitoramento de logs / analytics |
| Visitantes que navegam até a página de detalhes | 0 | >50% dos que acessam a listagem | Analytics de navegação |
| Tempo de carregamento da listagem | N/A | ≤3 segundos em 4G simulado | Teste de performance com rede 4G simulada |
| Seed executado com sucesso | N/A | 100% sem erros e sem duplicatas | Resultado da execução do script |

---

## Grupo 5 — Estimativa

> Preencha após o escopo completo estar definido e revisado.

**Use Points gerados:** _A preencher_
**Estimativa de custo:** _A preencher_
