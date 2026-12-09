# Exercício guiado: lista de tarefas

Pequeno exercício de JavaScript para praticar lógica, arrays, módulos e testes automatizados. Use como material de estudo: leia cada função, tente explicar o que faz e complete os desafios por conta própria.

## Requisitos

- Adicionar uma tarefa com texto não vazio.
- Marcar tarefa como concluída.
- Remover tarefa pelo identificador.
- Filtrar tarefas por estado.
- Cobrir os comportamentos principais com testes.

## Como executar

Requer Node.js 20 ou superior.

```bash
npm test
```

## O que já funciona

O arquivo `src/tarefas.js` contém funções para adicionar, remover e filtrar tarefas. Os testes em `test/tarefas.test.js` verificam esses comportamentos.

## Seu desafio

1. Implemente `concluirTarefa(tarefas, id)` sem alterar o array original.
2. Acrescente testes para concluir uma tarefa, id inexistente e filtro inválido.
3. Faça uma tela HTML simples para criar, concluir e remover tarefas.
4. Se usar assistência de IA, anote o que ela sugeriu, o que você modificou e o que consegue explicar.

## Transparência

Este material foi preparado como ponto de partida de estudo. Antes de apresentá-lo como trabalho próprio, complete os desafios, revise o código e descreva com precisão as partes que você implementou.

