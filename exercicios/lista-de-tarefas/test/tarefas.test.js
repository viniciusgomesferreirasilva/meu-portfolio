import test from 'node:test';
import assert from 'node:assert/strict';
import { adicionarTarefa, concluirTarefa, filtrarTarefas, removerTarefa } from '../src/tarefas.js';

test('adiciona uma tarefa pendente e limpa espaços do título', () => {
  assert.deepEqual(adicionarTarefa([], '  estudar  '), [
    { id: 1, titulo: 'estudar', concluida: false }
  ]);
});

test('não aceita título vazio', () => {
  assert.throws(() => adicionarTarefa([], '   '), /título/);
});

test('filtra tarefas concluídas e pendentes', () => {
  const tarefas = [
    { id: 1, titulo: 'ler', concluida: false },
    { id: 2, titulo: 'praticar', concluida: true }
  ];
  assert.deepEqual(filtrarTarefas(tarefas, 'pendentes').map(t => t.id), [1]);
  assert.deepEqual(filtrarTarefas(tarefas, 'concluidas').map(t => t.id), [2]);
});

test('remove somente a tarefa com o id indicado', () => {
  const tarefas = [
    { id: 1, titulo: 'ler', concluida: false },
    { id: 2, titulo: 'praticar', concluida: false }
  ];
  assert.deepEqual(removerTarefa(tarefas, 1), [tarefas[1]]);
});

test('filtro inválido retorna uma mensagem clara', () => {
  assert.throws(() => filtrarTarefas([], 'arquivadas'), /Filtro inválido/);
});

test('concluir tarefa preserva as demais tarefas e não altera a lista original', () => {
  const tarefas = [
    { id: 1, titulo: 'ler', concluida: false },
    { id: 2, titulo: 'praticar', concluida: false }
  ];
  assert.deepEqual(concluirTarefa(tarefas, 1), [
    { id: 1, titulo: 'ler', concluida: true },
    tarefas[1]
  ]);
  assert.equal(tarefas[0].concluida, false);
});

