import test from 'node:test';
import assert from 'node:assert/strict';
import { concluirTarefa } from '../src/tarefas.js';

test('marca a tarefa indicada como concluída sem alterar a lista original', () => {
  const tarefas = [{ id: 1, titulo: 'ler', concluida: false }];
  const resultado = concluirTarefa(tarefas, 1);
  assert.deepEqual(resultado, [{ id: 1, titulo: 'ler', concluida: true }]);
  assert.equal(tarefas[0].concluida, false);
});

test('informa quando o id da tarefa não existe', () => {
  assert.throws(() => concluirTarefa([], 99), /não encontrada/);
});

