import test from 'node:test';
import assert from 'node:assert/strict';
import { adicionarTarefa, concluirTarefa, filtrarTarefas, removerTarefa } from '../src/tarefas.js';

test('adds a pending task and trims whitespace from its title', () => {
  assert.deepEqual(adicionarTarefa([], '  study  '), [
    { id: 1, titulo: 'study', concluida: false }
  ]);
});

test('rejects an empty title', () => {
  assert.throws(() => adicionarTarefa([], '   '), /title/);
});

test('filters completed and pending tasks', () => {
  const tarefas = [
    { id: 1, titulo: 'read', concluida: false },
    { id: 2, titulo: 'practice', concluida: true }
  ];
  assert.deepEqual(filtrarTarefas(tarefas, 'pendentes').map(t => t.id), [1]);
  assert.deepEqual(filtrarTarefas(tarefas, 'concluidas').map(t => t.id), [2]);
});

test('removes only the task with the selected ID', () => {
  const tarefas = [
    { id: 1, titulo: 'read', concluida: false },
    { id: 2, titulo: 'practice', concluida: false }
  ];
  assert.deepEqual(removerTarefa(tarefas, 1), [tarefas[1]]);
});

test('returns a clear message for an invalid filter', () => {
  assert.throws(() => filtrarTarefas([], 'arquivadas'), /Invalid filter/);
});

test('completing a task preserves the other tasks and does not mutate the original list', () => {
  const tarefas = [
    { id: 1, titulo: 'read', concluida: false },
    { id: 2, titulo: 'practice', concluida: false }
  ];
  assert.deepEqual(concluirTarefa(tarefas, 1), [
    { id: 1, titulo: 'read', concluida: true },
    tarefas[1]
  ]);
  assert.equal(tarefas[0].concluida, false);
});
