export function adicionarTarefa(tarefas, texto) {
  const titulo = texto.trim();
  if (!titulo) throw new Error('A tarefa precisa ter um título.');

  const proximoId = tarefas.reduce((maior, tarefa) => Math.max(maior, tarefa.id), 0) + 1;
  return [...tarefas, { id: proximoId, titulo, concluida: false }];
}

export function removerTarefa(tarefas, id) {
  return tarefas.filter(tarefa => tarefa.id !== id);
}

export function filtrarTarefas(tarefas, filtro = 'todas') {
  if (filtro === 'pendentes') return tarefas.filter(tarefa => !tarefa.concluida);
  if (filtro === 'concluidas') return tarefas.filter(tarefa => tarefa.concluida);
  if (filtro !== 'todas') throw new Error('Filtro inválido.');
  return [...tarefas];
}
export function concluirTarefa(tarefas, id) {
  let encontrada = false;
  const atualizadas = tarefas.map(tarefa => {
    if (tarefa.id !== id) return tarefa;
    encontrada = true;
    return { ...tarefa, concluida: true };
  });
  if (!encontrada) throw new Error('Tarefa não encontrada.');
  return atualizadas;
}

