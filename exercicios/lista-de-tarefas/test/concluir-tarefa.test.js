import test from 'node:test';
import assert from 'node:assert/strict';
import { concluirTarefa } from '../src/tarefas.js';

test('marks the selected task as completed without changing the original list', () => {
  const tarefas = [{ id: 1, titulo: 'read', concluida: false }];
  const resultado = concluirTarefa(tarefas, 1);
  assert.deepEqual(resultado, [{ id: 1, titulo: 'read', concluida: true }]);
  assert.equal(tarefas[0].concluida, false);
});

test('reports when the task ID does not exist', () => {
  assert.throws(() => concluirTarefa([], 99), /Task not found/);
});
