# Checklist de validações — CRUD de produtos

## ID

Aplicável à busca por ID, atualização e exclusão.

- [ ] Deve ser um número inteiro.
- [ ] Deve ser maior ou igual a 1.
- [ ] Deve corresponder a um produto existente.

## Nome

- [ ] Deve ser do tipo texto (string).
- [ ] É obrigatório.
- [ ] Não pode ser vazio ou conter apenas espaços.
- [ ] Deve ter no máximo 255 caracteres após a remoção dos espaços das extremidades.

## Código

- [ ] Deve ser do tipo texto (string).
- [ ] É obrigatório.
- [ ] Não pode ser vazio ou conter apenas espaços.
- [ ] Deve ter no máximo 255 caracteres após a remoção dos espaços das extremidades.
- [ ] Deve ser único, não podendo pertencer a outro produto cadastrado.

## Descrição

- [ ] É opcional (pode ser omitida ou nula).
- [ ] Quando informada e não nula, deve ser do tipo texto (string).
- [ ] Deve ter no máximo 255 caracteres.

## Estoque

- [ ] É obrigatório no cadastro.
- [ ] Deve ser um número inteiro.
- [ ] Deve ser maior ou igual a zero.
- [ ] Não pode ser informado na atualização comum do produto.
- [ ] A alteração do saldo deve ser realizada pela operação específica de estoque.

## Estoque mínimo

- [ ] É obrigatório no cadastro e na atualização.
- [ ] Deve ser um número inteiro.
- [ ] Deve ser maior ou igual a zero.

## Regra de exclusão

- [ ] Produtos com histórico de expedições não podem ser excluídos.

## Status HTTP esperados

| Situação | Status HTTP |
| --- | --- |
| Listagem, busca ou atualização realizada com sucesso | 200 OK |
| Cadastro realizado com sucesso | 201 Created |
| Exclusão realizada com sucesso | 204 No Content |
| Dados inválidos | 400 Bad Request |
| Produto não encontrado | 404 Not Found |
| Código duplicado ou exclusão impedida pelo histórico | 409 Conflict |
| Erro interno inesperado | 500 Internal Server Error |
