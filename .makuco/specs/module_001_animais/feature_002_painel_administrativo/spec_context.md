# FEATURE-002 — Painel Administrativo

---

## Grupo 1 — Identificação

**Feature:** FEATURE-002 — Painel Administrativo
**Módulo:** MODULE-001 — Animais
**Status:** Rascunho
**Criado por:** Wilde Rossi — 2026-06-01
**Aprovado por:** _A preencher_

---

## Objetivo da Feature

O painel administrativo centraliza o gerenciamento do conteúdo da plataforma CatDog. Sem ele, qualquer alteração no catálogo de animais exige acesso direto ao banco de dados. A feature entrega ao administrador da plataforma uma interface protegida por autenticação onde ele pode cadastrar, editar e remover animais, mantendo o conteúdo público sempre atualizado e preciso. O principal beneficiado é o operador responsável pela plataforma, que passa a gerenciar o catálogo de forma autônoma, sem dependência de ferramentas técnicas.

---

## Grupo 2 — Contexto

### Quem Acessa

| Perfil / Permissão | Nível de acesso | Observação |
|---|---|---|
| Administrador | Total (leitura, criação, edição, remoção) | Único usuário do painel; credenciais fixas (username: "admin") |

---

### Premissas

- Existe apenas um usuário administrador na plataforma; não há cadastro de novos usuários.
- As credenciais do administrador são fixas (username "admin", senha "admin") e definidas em tempo de desenvolvimento/configuração.
- O visitante público não tem acesso nem visibilidade do painel administrativo.
- O modelo de dados de Animal (FEATURE-001) já está implementado; o painel reutiliza essa estrutura.
- O modelo de Doador existente (nome, cidade) será estendido para incluir o telefone de contato, necessário para o cadastro pelo painel.
- O upload de fotos pressupõe que a infraestrutura de armazenamento de arquivos já está disponível ou será provisionada junto com esta feature.

---

### Dependências

| Dependência | Tipo | Status | Impacto se não resolvida |
|---|---|---|---|
| FEATURE-001 — Listagem de Animais | FEATURE-001 | Resolvida | Modelo de Animal e Doador já existem; painel reutiliza e estende |
| Campo "telefone" no modelo de Doador | Decisão técnica | Pendente | Sem ele o cadastro de animal via painel não armazena o contato do doador |
| Infraestrutura de upload de arquivos/fotos | Decisão técnica | Pendente | Bloqueia cadastro e edição de fotos dos animais |

---

### Referências e Insumos

**Protótipo / Wireframe:**
- Arquivo local: _`specs/module_001_animais/feature_002_painel_administrativo/assets/prototype-v1.png`_ (a criar)
- Link externo: _não disponível_

**Artefatos consultados:**
- Descrição inicial fornecida pelo usuário em 2026-06-01
- `spec_context.md` de FEATURE-001 — estrutura de dados de Animal e Doador

**Tabelas de banco de dados:** AdoptableAnimal, Donor (com extensão do campo phone)
**MCPs utilizados:** _nenhum nesta feature_
**SKILLs utilizados:** _nenhum nesta feature_

---

## Grupo 3 — Comportamento

### Histórias de Usuário

---

#### HU-01 — Autenticar no painel administrativo

Como administrador, quero acessar o painel por meio de um login com usuário e senha, para que apenas eu possa gerenciar o conteúdo da plataforma.

**Pode ser testada independentemente:** Acessar a URL de login, inserir as credenciais corretas e verificar se o painel é exibido.

**Cenários de aceite:**

1. **Dado** que o administrador acessa a página de login, **quando** insere o username "admin" e a senha correta e confirma, **então** é redirecionado para a área administrativa.
2. **Dado** que o administrador está na página de login, **quando** insere credenciais incorretas, **então** permanece na página de login e uma mensagem de erro é exibida.
3. **Dado** que o administrador está autenticado, **quando** tenta acessar a área administrativa diretamente pela URL, **então** o acesso é concedido sem novo redirecionamento para login.
4. **Dado** que um visitante não autenticado tenta acessar qualquer URL da área administrativa, **quando** a requisição é recebida, **então** é redirecionado para a página de login.
5. **Dado** que o administrador está autenticado, **quando** clica em "Sair", **então** a sessão é encerrada e ele é redirecionado para a página de login.

---

#### HU-02 — Visualizar lista de animais cadastrados

Como administrador autenticado, quero ver todos os animais cadastrados na plataforma, para que eu tenha uma visão geral do catálogo e possa identificar registros para editar ou remover.

**Pode ser testada independentemente:** Acessar a área administrativa e verificar se todos os animais do banco (independente de status) são listados com suas informações básicas.

**Cenários de aceite:**

1. **Dado** que o administrador está autenticado, **quando** acessa a área administrativa, **então** vê uma lista de todos os animais cadastrados (disponíveis e adotados), exibindo nome, tipo, cidade, estado e status de cada um.
2. **Dado** que não há animais cadastrados, **quando** o administrador acessa a lista, **então** é exibida uma mensagem informando que nenhum animal foi cadastrado ainda.

---

#### HU-03 — Cadastrar novo animal

Como administrador autenticado, quero cadastrar um novo animal no sistema, para que ele apareça na listagem pública após ser salvo.

**Pode ser testada independentemente:** Preencher o formulário de cadastro com todos os campos obrigatórios e verificar se o animal aparece na listagem pública após salvar.

**Cenários de aceite:**

1. **Dado** que o administrador acessa o formulário de cadastro e preenche todos os campos obrigatórios (nome, cidade, estado, tipo, ao menos 1 foto, telefone do doador), **quando** confirma o cadastro, **então** o animal é salvo e passa a aparecer na listagem pública com status "disponível".
2. **Dado** que o administrador tenta salvar o formulário com campos obrigatórios em branco, **quando** confirma o cadastro, **então** os campos inválidos são destacados com mensagens de erro e o animal não é salvo.
3. **Dado** que o administrador tenta cadastrar sem adicionar ao menos 1 foto, **quando** confirma o cadastro, **então** o sistema exibe uma mensagem informando que ao menos uma foto é obrigatória.

---

#### HU-04 — Editar dados de um animal

Como administrador autenticado, quero editar os dados de um animal já cadastrado, para que as informações da plataforma se mantenham precisas e atualizadas.

**Pode ser testada independentemente:** Alterar o nome de um animal existente e verificar se a mudança reflete na listagem pública.

**Cenários de aceite:**

1. **Dado** que o administrador seleciona um animal da lista e acessa a tela de edição, **quando** altera qualquer campo e salva, **então** as novas informações ficam disponíveis imediatamente na listagem pública.
2. **Dado** que o administrador edita um animal e remove todas as suas fotos, **quando** tenta salvar, **então** o sistema impede a operação e exibe mensagem informando que ao menos uma foto é obrigatória.
3. **Dado** que o administrador edita um animal e tenta salvar com um campo obrigatório em branco, **quando** confirma, **então** o campo inválido é destacado e o animal não é atualizado.

---

#### HU-05 — Remover um animal

Como administrador autenticado, quero remover um animal do sistema, para que registros inválidos ou encerrados sejam excluídos permanentemente do catálogo.

**Pode ser testada independentemente:** Remover um animal e verificar que ele deixa de aparecer na listagem pública.

**Cenários de aceite:**

1. **Dado** que o administrador seleciona um animal na lista e aciona a remoção, **quando** confirma a ação na caixa de confirmação, **então** o animal é removido permanentemente e deixa de aparecer na listagem pública.
2. **Dado** que o administrador aciona a remoção de um animal, **quando** cancela a caixa de confirmação, **então** nenhuma ação é executada e o animal permanece no sistema.

---

#### HU-06 — Gerenciar fotos de um animal

Como administrador autenticado, quero adicionar e remover fotos de um animal durante o cadastro ou edição, para que as imagens exibidas ao visitante estejam sempre corretas e atualizadas.

**Pode ser testada independentemente:** Fazer upload de 3 fotos para um animal, remover 1 e verificar que apenas 2 aparecem no carrossel público.

**Cenários de aceite:**

1. **Dado** que o administrador está no formulário de cadastro ou edição, **quando** faz upload de uma imagem, **então** a foto é exibida na lista de fotos do formulário antes de salvar.
2. **Dado** que o administrador tem múltiplas fotos em um animal, **quando** remove uma foto individualmente, **então** apenas aquela foto é removida da lista; as demais permanecem.
3. **Dado** que o administrador tenta remover a última foto de um animal na edição, **quando** confirma a remoção, **então** o sistema impede a operação e exibe mensagem informando que ao menos uma foto é obrigatória.

---

### Regras de Negócio

- **RN-01:** Existe exatamente um usuário administrador na plataforma. Não é possível criar, editar ou remover usuários administradores pela interface.
- **RN-02:** O acesso a qualquer tela da área administrativa exige sessão autenticada válida. Requisições sem sessão são redirecionadas para o login.
- **RN-03:** Um animal deve ter ao menos 1 foto cadastrada para ser salvo (criação ou edição). Operações que resultem em zero fotos são bloqueadas.
- **RN-04:** Ao cadastrar um animal, o status inicial é sempre "disponível".
- **RN-05:** A remoção de um animal é permanente (exclusão física). Não há lixeira ou inativação.
- **RN-06:** O campo "estado" aceita somente siglas de UF brasileiras (2 caracteres, letras maiúsculas).
- **RN-07:** O campo "tipo" aceita somente os valores "cachorro" ou "gato".
- **RN-08:** O telefone de contato do doador é armazenado no registro do animal (ou vinculado ao doador); ele não é exibido na listagem pública (FEATURE-001 permanece inalterada nesse aspecto).
- **RN-09:** A área administrativa não é acessível por visitantes anônimos; a URL do painel não é referenciada em nenhuma parte da interface pública.

---

### Requisitos Funcionais

#### O que o sistema exibe ao ser acessado

Ao acessar a URL da área administrativa sem sessão válida, o sistema exibe a tela de login com os campos "Usuário" e "Senha" e um botão de confirmação.

Após autenticação bem-sucedida, o administrador acessa o painel principal, que exibe:
- Lista de todos os animais cadastrados (disponíveis e adotados), com nome, tipo, cidade, estado e status.
- Botão para cadastrar novo animal.
- Para cada animal da lista: botões de editar e remover.

#### Ações disponíveis

**Ação 1 — Autenticar**

O administrador preenche os campos "Usuário" e "Senha" e confirma.

Regras condicionais:
- Se as credenciais estiverem corretas → o sistema inicia a sessão e redireciona para o painel principal.
- Se as credenciais estiverem incorretas → permanece na tela de login e exibe mensagem de erro.
- Se os campos estiverem em branco → exibe mensagem solicitando o preenchimento.

**Ação 2 — Cadastrar animal**

O administrador clica em "Cadastrar animal", preenche o formulário e confirma.

Campos do formulário:
- Nome (texto, obrigatório)
- Tipo (cachorro / gato, obrigatório)
- Sexo (macho / fêmea, obrigatório)
- Porte (pequeno / médio / grande, obrigatório)
- Idade em anos (número inteiro, mínimo 0, obrigatório)
- Cidade (texto, obrigatório)
- Estado — UF (sigla 2 letras, obrigatório)
- Descrição (texto livre, opcional)
- Fotos (upload de ao menos 1 imagem, obrigatório)
- Telefone de contato do doador (texto, obrigatório)

Regras condicionais:
- Se todos os campos obrigatórios estiverem preenchidos e ao menos 1 foto carregada → animal é salvo com status "disponível".
- Se algum campo obrigatório estiver vazio → destaca os campos inválidos e bloqueia o salvamento.
- Se nenhuma foto foi adicionada → bloqueia o salvamento com mensagem específica.

**Ação 3 — Editar animal**

O administrador clica em "Editar" em um animal da lista, altera os campos desejados e confirma.

Regras condicionais:
- Se todos os campos obrigatórios permanecerem preenchidos e ao menos 1 foto presente → as alterações são salvas e refletem imediatamente na listagem pública.
- Se algum campo obrigatório for esvaziado → destaca os campos inválidos e bloqueia o salvamento.
- Se todas as fotos forem removidas → bloqueia o salvamento com mensagem específica.

**Ação 4 — Remover animal**

O administrador clica em "Remover" em um animal da lista.

Regras condicionais:
- Se o administrador confirmar a caixa de confirmação → o animal é excluído permanentemente do banco e removido da listagem pública imediatamente.
- Se o administrador cancelar a caixa de confirmação → nenhuma ação é executada.

**Ação 5 — Encerrar sessão**

O administrador clica em "Sair".

Regras condicionais:
- A sessão é encerrada e o administrador é redirecionado para a tela de login.

---

#### Validações e Restrições

- "Nome" é obrigatório.
- "Tipo" é obrigatório e aceita somente "cachorro" ou "gato".
- "Sexo" é obrigatório e aceita somente "macho" ou "fêmea".
- "Porte" é obrigatório e aceita somente "pequeno", "médio" ou "grande".
- "Idade" é obrigatória, aceita somente números inteiros maiores ou iguais a 0.
- "Cidade" é obrigatória.
- "Estado" é obrigatório, aceita somente siglas de UF com exatamente 2 letras maiúsculas.
- "Fotos" requer ao menos 1 imagem; o sistema bloqueia salvar sem foto.
- "Telefone de contato do doador" é obrigatório.
- A remoção de um animal exige confirmação explícita do administrador antes de ser executada.
- Nenhuma das telas do painel é acessível sem sessão autenticada.

---

#### Mensagens ao Usuário

| Condição | Mensagem |
|---|---|
| Credenciais de login incorretas | 'Usuário ou senha incorretos.' |
| Campos obrigatórios em branco no formulário | 'Preencha todos os campos obrigatórios.' |
| Tentativa de salvar animal sem foto | 'Adicione ao menos uma foto para continuar.' |
| Tentativa de remover a última foto na edição | 'O animal deve ter ao menos uma foto.' |
| Animal cadastrado com sucesso | 'Animal cadastrado com sucesso.' |
| Animal atualizado com sucesso | 'Animal atualizado com sucesso.' |
| Animal removido com sucesso | 'Animal removido com sucesso.' |
| Acesso à área administrativa sem sessão | Redirecionamento para a tela de login (sem mensagem de erro) |

---

### Requisitos Não Funcionais

| ID | Tipo | Requisito | Critério mensurável |
|---|---|---|---|
| RNF-01 | Segurança | O painel administrativo não pode ser acessado sem sessão válida | 100% das rotas da área admin retornam redirecionamento para login quando acessadas sem sessão |
| RNF-02 | Segurança | A senha do administrador não pode ser armazenada em texto claro | Validação por hash — nenhum log ou banco contém a senha em texto puro |
| RNF-03 | Responsividade | O painel deve ser utilizável em telas a partir de 768px de largura | Formulários, lista e botões sem sobreposição ou overflow em 768px e 1280px |
| RNF-04 | Desempenho | As operações de CRUD refletem na listagem pública sem necessidade de recarregar manualmente | Alterações visíveis na listagem pública em até 5 segundos após confirmação no painel |
| RNF-05 | Compatibilidade | Funcionar nos navegadores modernos | Chrome, Firefox, Safari e Edge (últimas 2 versões) |

---

### O que Não Deve Ser Feito

- Esta feature não permite cadastro de novos usuários administradores.
- Esta feature não implementa recuperação de senha ou troca de senha pelo administrador.
- Esta feature não altera a interface pública de listagem de animais (FEATURE-001).
- Esta feature não exibe o telefone do doador na listagem pública.
- Esta feature não implementa aprovação de solicitações de adoção.
- Esta feature não gerencia doadores como entidade independente — o telefone do doador é informado no formulário do animal.
- Esta feature não implementa paginação da lista de animais no painel administrativo (MVP usa volume controlado).
- Esta feature não inclui controle de status manual (o animal é criado como "disponível" e a remoção é a única forma de encerrar um registro).

---

## Grupo 4 — Validação

### Casos de Teste

| ID | Cenário | Entrada | Resultado esperado | Tipo |
|---|---|---|---|---|
| CT-01 | Login com credenciais corretas | username "admin", senha correta | Redirecionado para o painel principal | Positivo |
| CT-02 | Login com senha incorreta | username "admin", senha errada | Permanece no login, mensagem "Usuário ou senha incorretos." | Negativo |
| CT-03 | Login com campos em branco | Formulário vazio | Campos destacados, mensagem de preenchimento obrigatório | Negativo |
| CT-04 | Acesso direto ao painel sem sessão | URL do painel sem login prévio | Redirecionamento para a tela de login | Negativo |
| CT-05 | Acesso ao painel com sessão válida | Sessão ativa | Painel carregado sem redirecionamento | Positivo |
| CT-06 | Encerrar sessão | Clique em "Sair" | Sessão encerrada, redirecionado para o login | Positivo |
| CT-07 | Listar animais cadastrados | Admin autenticado acessa painel | Lista com todos os animais (disponíveis e adotados) exibida | Positivo |
| CT-08 | Listar animais com banco vazio | Nenhum animal cadastrado | Mensagem de lista vazia exibida | Borda |
| CT-09 | Cadastrar animal com todos os campos | Formulário preenchido completo com 2 fotos | Animal salvo e visível na listagem pública | Positivo |
| CT-10 | Cadastrar animal sem campo obrigatório | Nome em branco, restante preenchido | Campo "Nome" destacado, animal não salvo | Negativo |
| CT-11 | Cadastrar animal sem foto | Formulário preenchido sem foto | Mensagem "Adicione ao menos uma foto para continuar.", animal não salvo | Negativo |
| CT-12 | Editar nome de animal | Alterar nome de animal existente | Nome atualizado visível na listagem pública | Positivo |
| CT-13 | Editar animal removendo campo obrigatório | Apagar cidade de um animal | Campo destacado, alteração não salva | Negativo |
| CT-14 | Editar animal removendo todas as fotos | Remover última foto na tela de edição | Mensagem "O animal deve ter ao menos uma foto.", alteração não salva | Negativo |
| CT-15 | Remover animal com confirmação | Clicar "Remover" e confirmar | Animal excluído, não aparece mais na listagem pública | Positivo |
| CT-16 | Remover animal cancelando confirmação | Clicar "Remover" e cancelar | Animal permanece no sistema sem alteração | Negativo |
| CT-17 | Upload de múltiplas fotos | 3 imagens carregadas no formulário | 3 fotos exibidas na prévia do formulário | Positivo |
| CT-18 | Remover foto individual no formulário | Remover 1 de 3 fotos adicionadas | Apenas a foto removida é excluída da lista; 2 permanecem | Positivo |
| CT-19 | Tentar remover última foto na edição | Remover única foto de animal existente | Operação bloqueada com mensagem de validação | Borda |

---

### Critérios de Aceite

**Comportamento e entrega:**
- [ ] CA-01: A tela de login é exibida ao acessar a área administrativa sem sessão válida.
- [ ] CA-02: Login com credenciais corretas redireciona para o painel principal.
- [ ] CA-03: Login com credenciais incorretas exibe mensagem de erro e permanece no login.
- [ ] CA-04: Qualquer URL da área administrativa é inacessível sem sessão (redireciona para login).
- [ ] CA-05: O painel principal exibe a lista de todos os animais (disponíveis e adotados) com nome, tipo, cidade, estado e status.
- [ ] CA-06: O administrador pode cadastrar um animal preenchendo todos os campos obrigatórios e adicionando ao menos 1 foto.
- [ ] CA-07: O animal cadastrado aparece imediatamente na listagem pública com status "disponível".
- [ ] CA-08: Tentativa de salvar animal sem foto é bloqueada com mensagem específica.
- [ ] CA-09: Tentativa de salvar animal com campo obrigatório vazio é bloqueada com destaque nos campos inválidos.
- [ ] CA-10: O administrador pode editar qualquer campo de um animal e as alterações refletem na listagem pública.
- [ ] CA-11: Tentativa de editar um animal resultando em zero fotos é bloqueada com mensagem específica.
- [ ] CA-12: O administrador pode remover um animal após confirmação explícita; o animal deixa de aparecer na listagem pública.
- [ ] CA-13: O cancelamento da caixa de confirmação de remoção não executa nenhuma ação.
- [ ] CA-14: Clicar em "Sair" encerra a sessão e redireciona para a tela de login.
- [ ] CA-15: O telefone de contato do doador é salvo junto ao animal e não é exibido na interface pública.

**Regressão:**
- [ ] FEATURE-001 — Listagem de Animais: verificar que animais cadastrados pelo painel aparecem corretamente na listagem pública, e que animais removidos desaparecem da listagem sem afetar outros registros.

**Qualidade de código (SonarQube):**
- [ ] Quality Gate aprovado sem bloqueadores
- [ ] Cobertura de testes: mínimo de 80% nas classes alteradas
- [ ] Zero issues de segurança (Severity: Blocker ou Critical)

---

### Critério de Sucesso da Feature

| Métrica | Baseline atual | Meta após entrega | Como será medida |
|---|---|---|---|
| Operações de CRUD realizadas sem acesso ao banco de dados | 0% (requer acesso direto ao banco) | 100% via painel administrativo | Observação operacional |
| Taxa de sucesso no login com credenciais corretas | N/A | 100% | Teste funcional |
| Animais cadastrados pelo painel visíveis na listagem pública | N/A | 100% (sem atraso perceptível) | Teste funcional pós-cadastro |
| Tentativas de acesso não autorizado ao painel bloqueadas | N/A | 100% redirecionadas para login | Teste de segurança de rota |

---

## Grupo 5 — Estimativa

> Preencha após o escopo completo estar definido e revisado.

**Use Points gerados:** _A preencher_
**Estimativa de custo:** _A preencher_
