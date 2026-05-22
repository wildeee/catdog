# Detalhamento do Escopo Macro do Projeto

## Visão Geral do Produto

O CatDog do Wilde é um sistema de divulgação de animais para adoção, focado em centralizar em um único lugar as informações de cães e gatos disponíveis. O produto substitui a dependência de redes sociais para expor os animais, facilitando a consulta pública e o contato com o doador. Quando estiver completo, o sistema permitirá que o administrador mantenha os animais cadastrados, que visitantes consultem os dados sem criar conta e que interessados solicitem o cadastro de novos animais para doação.

---

## Roadmap

| Ordem | Módulo | O que entrega ao negócio |
|---|---|---|
| 1 | Gestão de animais para doação | Permite organizar e manter o catálogo de animais disponíveis com controle pelo administrador |
| 2 | Exibição pública de animais | Permite que qualquer visitante encontre animais disponíveis e visualize suas informações |
| 3 | Contato e solicitação de cadastro | Permite que visitantes acessem os dados do doador e que terceiros solicitem o cadastro de um animal |

---

## Módulos e Features

---

### Módulo: Gestão de animais para doação

Este módulo atende o administrador do sistema e concentra as ações de manutenção das informações dos animais disponíveis para adoção. Ele existe para garantir que o conteúdo publicado esteja organizado, atualizado e seja fácil de administrar sem depender de canais dispersos como redes sociais.

#### Feature: Cadastrar animal para doação

O administrador deve conseguir registrar um animal com os dados necessários para sua divulgação pública. A feature serve para iniciar a publicação de um novo animal no sistema e torná-lo disponível para consulta pelos visitantes.

O cadastro precisa representar corretamente o animal disponível para adoção, com informações suficientes para que a pessoa interessada entenda o contexto da divulgação. O valor para o negócio está em facilitar a entrada de novos animais na vitrine pública de adoção.

#### Feature: Editar animal cadastrado

O administrador deve poder atualizar as informações de um animal já publicado, corrigindo dados, ajustando descrições ou alterando contatos quando necessário. Essa feature serve para manter o conteúdo confiável ao longo do tempo.

Ela evita que dados desatualizados permaneçam visíveis ao público e garante que o site reflita a situação real do animal. Isso reduz retrabalho manual e melhora a qualidade da divulgação.

#### Feature: Remover animal cadastrado

O administrador deve conseguir excluir ou desativar um animal que já não esteja mais disponível para adoção. A feature serve para evitar que visitantes encontrem anúncios antigos ou incorretos.

Ela é importante para manter a lista pública limpa e atualizada, especialmente quando o animal já encontrou um lar definitivo ou quando a divulgação precisa ser encerrada. O valor entregue é a confiabilidade do catálogo exibido.

#### Feature: Cadastrar dados do doador

O administrador deve registrar os dados de contato do doador vinculado a cada animal divulgado. Essa feature serve para ligar a oferta do animal às informações corretas de quem responde pela doação.

Os dados do doador são essenciais para que o visitante consiga seguir a conversa fora do sistema. O valor para o negócio está em permitir a ponte entre a divulgação pública e o contato direto com a pessoa responsável.

---

### Módulo: Exibição pública de animais

Este módulo atende visitantes anônimos e concentra a navegação pública do sistema. Ele existe para permitir que qualquer pessoa encontre rapidamente os animais disponíveis para adoção, sem necessidade de cadastro ou autenticação.

#### Feature: Ver lista de animais disponíveis

O visitante deve conseguir visualizar a lista pública de animais disponíveis para adoção. Essa feature serve para apresentar os anúncios de forma centralizada e acessível a qualquer pessoa que entre no site.

A lista deve funcionar como porta de entrada para a divulgação, facilitando a descoberta dos animais e apoiando o objetivo de ampliar o alcance das adoções. O valor está em tornar a consulta simples e direta.

#### Feature: Abrir a página de detalhes de um animal

O visitante deve conseguir acessar uma página com mais informações sobre cada animal divulgado. Essa feature serve para aprofundar a apresentação do animal e apoiar a decisão de entrar em contato com o doador.

A página de detalhes deve reunir os dados relevantes para compreensão da adoção, evitando que o visitante precise buscar informações em outros canais. O valor está em melhorar a clareza da divulgação.

#### Feature: Filtrar ou buscar animais

O visitante deve conseguir localizar animais com mais facilidade por meio de filtros ou busca. Essa feature serve para reduzir o esforço de navegação quando houver mais de um anúncio publicado.

Ela é útil para acelerar o encontro de um animal específico ou de um perfil de interesse. O valor para o negócio está em melhorar a usabilidade da vitrine pública e aumentar as chances de contato.

#### Feature: Ver dados de contato do doador

O visitante deve conseguir consultar os dados de contato do doador associados ao animal. Essa feature serve para conectar a divulgação do site ao canal real de atendimento fora do sistema.

Ela é parte central do fluxo de adoção, porque permite que o interessado siga o processo diretamente com o responsável pelo animal. O valor está em transformar a visualização pública em oportunidade de contato real.

---

### Módulo: Contato e solicitação de cadastro

Este módulo atende pessoas que desejam incluir um animal no sistema, bem como o administrador que recebe essas solicitações. Ele existe para padronizar o primeiro contato e apoiar a entrada de novos animais na divulgação.

#### Feature: Solicitar cadastro de animal por contato externo

A pessoa interessada em cadastrar um animal para doação deve usar um contato externo exibido no site para falar com o responsável. Essa feature serve como porta de entrada para que terceiros informem a existência de um animal a ser divulgado.

O fluxo não exige conta nem formulário interno para o visitante, seguindo a regra de acesso aberto do sistema. O valor entregue é manter o processo simples, direto e alinhado com a forma como o projeto será operado.

#### Feature: Exibir meus dados para solicitação de cadastro

O sistema deve mostrar os dados do responsável pelo projeto para que terceiros possam solicitar o cadastro de um animal. Essa feature serve para centralizar o canal de entrada das novas solicitações.

Ela é importante para que pessoas que desejam contribuir com doações saibam como iniciar o contato corretamente. O valor para o negócio está em tornar o responsável facilmente localizável e acessível.

---

## Fora do Escopo

| Item excluído | Motivo |
|---|---|
| Cadastro de visitantes com login e senha | O site será público e sem conta para quem apenas consulta os animais |
| Área autenticada para adotantes | O objetivo é divulgar animais e contatos, não gerenciar perfis de usuários visitantes |
| Processo completo de adoção dentro do sistema | O projeto concentra divulgação e contato, não o fluxo operacional inteiro da adoção |
| Gestão de múltiplos perfis de usuário com permissões complexas | O produto é simples e centrado no administrador e no visitante anônimo |
