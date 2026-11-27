import assert from "node:assert/strict";
import test from "node:test";
import { loadTaskState, saveTaskState } from "../src/storage/taskStorage.js";

const task = {
  id: "TF-001",
  title: "Tarefa salva",
  description: "Persistida",
  priority: "Média",
  status: "Pendente",
};

function withLocalStorage(testBody) {
  const originalWindow = globalThis.window;
  const values = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, String(value)),
    },
  };

  try {
    testBody(values);
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
}

test("salva e recupera tarefas sem mudar o formato atual", () => {
  withLocalStorage((values) => {
    assert.equal(saveTaskState([task], 2), null);
    const saved = JSON.parse(values.get("taskflow.tasks.v1"));

    assert.deepEqual(loadTaskState(), {
      tasks: [task],
      nextTaskNumber: 2,
      canPersist: true,
      notice: null,
    });
    assert.equal(saved.version, 1);
  });
});

test("preserva lista vazia e contador de IDs após exclusão total", () => {
  withLocalStorage((values) => {
    saveTaskState([], 12);

    assert.deepEqual(loadTaskState(), {
      tasks: [],
      nextTaskNumber: 12,
      canPersist: true,
      notice: null,
    });
  });
});

test("dados corrompidos permanecem intactos e bloqueiam gravações", () => {
  withLocalStorage((values) => {
    values.set("taskflow.tasks.v1", "{inválido");
    const result = loadTaskState();

    assert.equal(result.canPersist, false);
    assert.match(result.notice, /inválidos/);
    assert.equal(values.get("taskflow.tasks.v1"), "{inválido");
  });
});

test("falhas de leitura e gravação são retornadas sem exceção", () => {
  const originalWindow = globalThis.window;
  globalThis.window = {
    localStorage: {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("bloqueado");
      },
    },
  };

  try {
    assert.equal(loadTaskState().canPersist, false);
    assert.match(saveTaskState([task], 2).message, /bloqueado/);
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});
