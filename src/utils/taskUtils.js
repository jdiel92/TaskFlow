const priorityOrder = { Alta: 0, Média: 1, Baixa: 2 };

export function normalizeTaskSearch(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

export function getTaskNumber(task) {
  const match = /^TF-(\d+)$/.exec(task?.id ?? "");
  const number = match ? Number(match[1]) : 0;
  return Number.isSafeInteger(number) ? number : 0;
}

export function getNextTaskNumber(tasks) {
  const highestNumber = tasks.reduce(
    (highest, task) => Math.max(highest, getTaskNumber(task)),
    0,
  );
  return highestNumber + 1;
}

export function createUniqueTaskId(tasks, startingNumber) {
  if (!Number.isSafeInteger(startingNumber) || startingNumber < 1) {
    throw new RangeError("O próximo número de tarefa deve ser positivo.");
  }

  const existingIds = new Set(tasks.map((task) => task.id));
  let number = Math.max(startingNumber, getNextTaskNumber(tasks));

  while (existingIds.has(`TF-${String(number).padStart(3, "0")}`)) {
    number += 1;
  }

  if (!Number.isSafeInteger(number + 1)) {
    throw new RangeError("O limite de IDs de tarefas foi atingido.");
  }

  return {
    id: `TF-${String(number).padStart(3, "0")}`,
    nextTaskNumber: number + 1,
  };
}

export function createTaskWithUniqueId(tasks, taskDetails, startingNumber) {
  const generatedId = createUniqueTaskId(tasks, startingNumber);

  return {
    task: { ...taskDetails, id: generatedId.id },
    nextTaskNumber: generatedId.nextTaskNumber,
  };
}

export function updateTaskById(tasks, taskId, updates) {
  return tasks.map((task) => {
    if (task.id !== taskId) return task;

    const changes = typeof updates === "function" ? updates(task) : updates;
    return { ...task, ...changes, id: task.id };
  });
}

export function removeTaskById(tasks, taskId) {
  return tasks.filter((task) => task.id !== taskId);
}

export function getTaskCounts(tasks) {
  return tasks.reduce(
    (counts, task) => ({
      total: counts.total + 1,
      pending: counts.pending + Number(task.status === "Pendente"),
      inProgress: counts.inProgress + Number(task.status === "Em andamento"),
      completed: counts.completed + Number(task.status === "Concluída"),
    }),
    { total: 0, pending: 0, inProgress: 0, completed: 0 },
  );
}

export function filterAndSortTasks(
  tasks,
  { search = "", status = "all", priority = "all", sortOrder = "newest" } = {},
) {
  const normalizedSearch = normalizeTaskSearch(search.trim());
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      !normalizedSearch ||
      normalizeTaskSearch(`${task.id} ${task.title}`).includes(
        normalizedSearch,
      );
    const matchesStatus = status === "all" || task.status === status;
    const matchesPriority = priority === "all" || task.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // sort() recebe uma cópia para não alterar a lista mantida pelo estado.
  return [...filteredTasks].sort((first, second) => {
    if (sortOrder === "priority") {
      return (
        priorityOrder[first.priority] - priorityOrder[second.priority] ||
        first.title.localeCompare(second.title, "pt-BR")
      );
    }

    if (sortOrder === "title") {
      return first.title.localeCompare(second.title, "pt-BR");
    }

    const creationOrder = getTaskNumber(first) - getTaskNumber(second);
    return sortOrder === "oldest" ? creationOrder : -creationOrder;
  });
}
