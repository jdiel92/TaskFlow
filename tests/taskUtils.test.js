import assert from "node:assert/strict";
import test from "node:test";
import {
  createTaskWithUniqueId,
  createUniqueTaskId,
  filterAndSortTasks,
  getTaskCounts,
  removeTaskById,
  updateTaskById,
} from "../src/utils/taskUtils.js";

const tasks = [
  {
    id: "TF-001",
    title: "Configuração inicial",
    description: "Preparação",
    priority: "Alta",
    status: "Concluída",
  },
  {
    id: "TF-002",
    title: "Revisar componentes",
    description: "Organização",
    priority: "Média",
    status: "Em andamento",
  },
  {
    id: "TF-003",
    title: "Escrever documentação",
    description: "Detalhes",
    priority: "Baixa",
    status: "Pendente",
  },
];

test("busca ignora maiúsculas e acentos e combina filtros", () => {
  const results = filterAndSortTasks(tasks, {
    search: "CONFIGURACAO",
    status: "Concluída",
    priority: "Alta",
  });

  assert.deepEqual(results.map((task) => task.id), ["TF-001"]);
  assert.deepEqual(
    filterAndSortTasks(tasks, { search: "tf-002" }).map((task) => task.id),
    ["TF-002"],
  );
});

test("ordenação usa uma cópia e não altera a lista original", () => {
  const shuffledTasks = [tasks[2], tasks[0], tasks[1]];
  const originalIds = shuffledTasks.map((task) => task.id);
  const sorted = filterAndSortTasks(shuffledTasks, { sortOrder: "priority" });

  assert.deepEqual(sorted.map((task) => task.id), ["TF-001", "TF-002", "TF-003"]);
  assert.deepEqual(shuffledTasks.map((task) => task.id), originalIds);
});

test("atualização preserva o ID e exclusão remove somente o item indicado", () => {
  const updated = updateTaskById(tasks, "TF-002", {
    id: "TF-999",
    title: "Componentes revisados",
  });
  const remaining = removeTaskById(updated, "TF-001");

  assert.equal(updated[1].id, "TF-002");
  assert.equal(updated[1].title, "Componentes revisados");
  assert.deepEqual(remaining.map((task) => task.id), ["TF-002", "TF-003"]);
  assert.equal(tasks[0].title, "Configuração inicial");
});

test("IDs novos não colidem com tarefas existentes ou excluídas", () => {
  const generated = createUniqueTaskId(tasks, 1);
  const afterDeletion = createUniqueTaskId(tasks.slice(0, 1), 4);

  assert.deepEqual(generated, { id: "TF-004", nextTaskNumber: 5 });
  assert.deepEqual(afterDeletion, { id: "TF-004", nextTaskNumber: 5 });
  assert.deepEqual(createUniqueTaskId([], 12), {
    id: "TF-012",
    nextTaskNumber: 13,
  });
});

test("detalhes de cadastro não podem sobrescrever o ID gerado", () => {
  const result = createTaskWithUniqueId(
    tasks,
    { ...tasks[0], id: "TF-001" },
    4,
  );

  assert.equal(result.task.id, "TF-004");
  assert.equal(result.task.title, tasks[0].title);
});

test("indicadores contam os status sem alterar as tarefas", () => {
  assert.deepEqual(getTaskCounts(tasks), {
    total: 3,
    pending: 1,
    inProgress: 1,
    completed: 1,
  });
});
