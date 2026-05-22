# Glossário do Projeto

> **Como preencher:** registre aqui todos os termos do domínio de negócio que qualquer pessoa do time precisa conhecer para trabalhar neste projeto. Ordene alfabeticamente.
> **Regra de ouro:** se alguém de fora do negócio não entendesse um termo nas conversas, nos requisitos ou nas telas, ele deve estar aqui.

---

## Termos do Domínio

| Termo | Tradução EN | Definição | Evitar (sinônimos incorretos) |
|---|---|---|---|
| Administrador | Administrator | Pessoa responsável por manter o sistema atualizado. No CatDog do Wilde, é quem cadastra, edita e remove animais para doação, além de registrar os dados do doador e manter as informações exibidas ao público corretas. | admin, usuário comum |
| Animal para adoção | Adoptable animal | Cão ou gato divulgado no sistema para encontrar um novo lar. É a entidade central do produto e pode ter dados de identificação, descrição, imagens e vínculo com um doador responsável. | pet, anúncio, publicação |
| Doador | Donor | Pessoa que disponibiliza o animal para adoção ou é responsável por fornecer os dados do animal e o contato para que interessados possam seguir com o processo fora do sistema. | tutor, dono, responsável informal |
| Visitante anônimo | Anonymous visitor | Pessoa que acessa o site sem cadastro ou login para consultar os animais disponíveis, abrir detalhes e ver os dados de contato do doador. Não possui conta nem permissões de edição. | usuário, cliente, login |
| Solicitação de cadastro | Registration request | Pedido feito por uma pessoa interessada em incluir um animal para doação no sistema. No CatDog do Wilde, essa solicitação acontece por contato externo exibido no site e não por formulário autenticado dentro da plataforma. | cadastro de usuário, inscrição, ticket |

---

## Status e Ciclos de Vida

### Animal para adoção

O animal passa pelo ciclo de preparação, divulgação pública e encerramento da divulgação quando encontra um lar definitivo ou quando o anúncio deixa de ser válido.

| Status | Descrição | Transições permitidas |
|---|---|---|
| Rascunho | O animal foi iniciado no sistema, mas ainda não está visível ao público. | Pode avançar para Publicado ou ser removido |
| Publicado | O animal está disponível na vitrine pública para consulta dos visitantes. | Pode avançar para Finalizado, Editado ou Removido |
| Finalizado | O animal já encontrou um lar definitivo ou não está mais disponível para adoção. | Pode apenas ser removido da divulgação ativa |
| Removido | O cadastro foi encerrado e não deve mais aparecer como ativo na lista pública. | Sem transições para publicação |

### Solicitação de cadastro

A solicitação é enviada por contato externo e pode ser acompanhada pelo responsável até virar um cadastro de animal ou ser encerrada sem prosseguimento.

| Status | Descrição | Transições permitidas |
|---|---|---|
| Recebida | O contato inicial foi feito e a solicitação chegou ao responsável. | Pode avançar para Em análise ou ser encerrada |
| Em análise | O responsável está avaliando as informações do animal e do doador. | Pode avançar para Aprovada ou Rejeitada |
| Aprovada | O pedido foi aceito e o animal pode ser cadastrado no sistema. | Pode avançar para Concluída |
| Rejeitada | O pedido não seguirá para cadastro no sistema. | Sem nova etapa obrigatória |
| Concluída | O animal foi cadastrado e passou a fazer parte da divulgação pública. | Estado final |

---

## Relações Entre Termos

- Um **Animal para adoção** pertence a um **Doador** responsável pelas informações de contato exibidas ao público.
- O **Administrador** cadastra, edita e remove **Animais para adoção**, mantendo a lista pública atualizada.
- O **Visitante anônimo** consulta os **Animais para adoção** e usa os dados do **Doador** para seguir o contato fora do sistema.
- A **Solicitação de cadastro** é o caminho pelo qual terceiros pedem ao **Administrador** que um novo **Animal para adoção** seja incluído no sistema.
- Um **Animal para adoção** só deve aparecer na vitrine pública quando estiver com status **Publicado**.

---

## Siglas e Abreviações

| Sigla | Significado | Contexto de uso |
|---|---|---|
| Não há siglas de negócio definidas | — | O projeto não utiliza siglas específicas de domínio até o momento |

---

## Histórico de Alterações

| Data | Termo | Alteração | Motivo |
|---|---|---|---|
| 2026-05-22 | CatDog do Wilde | Adicionado | Criação inicial do glossário do projeto |
