const STORAGE_KEY = "taskflow.tasks.v1";
const STORAGE_VERSION = 1;
const validPriorities = new Set(["Alta", "Média", "Baixa"]);
const validStatuses = new Set(["Pendente", "Em andamento", "Concluída"]);

export function getTaskNumber(task) {
  return Number(task.id.split("-")[1]);
}

export function getNextTaskNumber(tasks) {
  const highestNumber = tasks.reduce(
    (highest, task) => Math.max(highest, getTaskNumber(task)),
    0,
  );
  return highestNumber + 1;
}

function isValidTask(task) {
  return (
    task !== null &&
    typeof task === "object" &&
    !Array.isArray(task) &&
    typeof task.id === "string" &&
    /^TF-\d+$/.test(task.id) &&
    Number.isSafeInteger(getTaskNumber(task)) &&
    getTaskNumber(task) > 0 &&
    typeof task.title === "string" &&
    task.title.trim().length > 0 &&
    typeof task.description === "string" &&
    validPriorities.has(task.priority) &&
    validStatuses.has(task.status)
  );
}

function isValidTaskList(tasks) {
  if (!Array.isArray(tasks) || !tasks.every(isValidTask)) return false;
  return new Set(tasks.map((task) => task.id)).size === tasks.length;
}

function isValidStoredState(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    value.version === STORAGE_VERSION &&
    isValidTaskList(value.tasks) &&
    Number.isSafeInteger(value.nextTaskNumber) &&
    value.nextTaskNumber >= getNextTaskNumber(value.tasks)
  );
}

function invalidDataResult() {
  return {
    tasks: null,
    nextTaskNumber: null,
    canPersist: false,
    notice:
      "Os dados salvos estão inválidos. Mantive o conteúdo sem alterações e carreguei as tarefas iniciais apenas nesta sessão.",
  };
}

export function loadTaskState() {
  let serialized;

  try {
    serialized = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return {
      tasks: null,
      nextTaskNumber: null,
      canPersist: false,
      notice:
        "Não foi possível ler o armazenamento do navegador. As alterações ficarão apenas nesta sessão.",
    };
  }

  if (serialized === null) {
    return {
      tasks: null,
      nextTaskNumber: null,
      canPersist: true,
      notice: null,
    };
  }

  let storedValue;
  try {
    storedValue = JSON.parse(serialized);
  } catch {
    return invalidDataResult();
  }

  if (Array.isArray(storedValue) && isValidTaskList(storedValue)) {
    return {
      tasks: storedValue,
      nextTaskNumber: getNextTaskNumber(storedValue),
      canPersist: true,
      notice: null,
    };
  }

  if (!isValidStoredState(storedValue)) return invalidDataResult();

  return {
    tasks: storedValue.tasks,
    nextTaskNumber: storedValue.nextTaskNumber,
    canPersist: true,
    notice: null,
  };
}

export function saveTaskState(tasks, nextTaskNumber) {
  if (
    !isValidTaskList(tasks) ||
    !Number.isSafeInteger(nextTaskNumber) ||
    nextTaskNumber < getNextTaskNumber(tasks)
  ) {
    return new Error("O estado das tarefas não passou na validação.");
  }

  // O contador persistido mantém os IDs únicos mesmo após excluir tarefas.
  const serialized = JSON.stringify({
    version: STORAGE_VERSION,
    nextTaskNumber,
    tasks,
  });

  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return null;
  } catch (error) {
    return error;
  }
}
