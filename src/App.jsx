import { useEffect, useRef, useState } from "react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import TaskFilters from "./components/TaskFilters.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskIndicators from "./components/TaskIndicators.jsx";
import TaskCard from "./components/TaskCard.jsx";
import {
  getNextTaskNumber,
  getTaskNumber,
  loadTaskState,
  saveTaskState,
} from "./storage/taskStorage.js";

// Usadas apenas quando ainda não há dados salvos ou eles não podem ser lidos.
const initialTasks = [
  {
    id: "TF-001",
    title: "Inicialização e configuração do projeto TaskFlow",
    description:
      "Preparar o ambiente de desenvolvimento e estabelecer a estrutura inicial da aplicação antes de implementar as funcionalidades.",
    priority: "Alta",
    status: "Concluída",
  },
  {
    id: "TF-002",
    title: "Componentização e renderização dinâmica",
    description:
      "Criar componentes reutilizáveis e organizar os dados das tarefas para renderizá-las dinamicamente com React.",
    priority: "Média",
    status: "Em andamento",
  },
  {
    id: "TF-003",
    title: "Adicionar persistência local de tarefas",
    description:
      "Planejar o armazenamento das tarefas no navegador para manter os dados disponíveis entre sessões.",
    priority: "Baixa",
    status: "Pendente",
  },
];

const priorityOrder = { Alta: 0, Média: 1, Baixa: 2 };

function App() {
  const [storageLoad] = useState(loadTaskState);
  const [tasks, setTasks] = useState(
    () => storageLoad.tasks ?? initialTasks,
  );
  const [storageNotice, setStorageNotice] = useState(storageLoad.notice);
  const [activeTaskForm, setActiveTaskForm] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const nextTaskNumber = useRef(
    storageLoad.nextTaskNumber ?? getNextTaskNumber(initialTasks),
  );

  useEffect(() => {
    if (!storageLoad.canPersist) return;

    const error = saveTaskState(tasks, nextTaskNumber.current);
    setStorageNotice(
      error
        ? "Não foi possível salvar no armazenamento do navegador. As alterações ficarão apenas nesta sessão."
        : null,
    );
  }, [tasks, storageLoad.canPersist]);

  // Pede confirmação antes de abandonar um formulário com alterações pendentes.
  function handleOpenTaskForm(nextForm) {
    const isSameForm =
      activeTaskForm?.mode === nextForm.mode &&
      (nextForm.mode === "create" ||
        activeTaskForm.taskId === nextForm.taskId);

    if (
      activeTaskForm &&
      !isSameForm &&
      !window.confirm("Descartar as alterações não salvas do formulário atual?")
    ) {
      return;
    }

    setActiveTaskForm(nextForm);
  }

  function handleSaveTask(taskDetails) {
    if (activeTaskForm?.mode === "edit") {
      const { taskId } = activeTaskForm;
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === taskId ? { ...task, ...taskDetails } : task,
        ),
      );
    } else {
      const id = `TF-${String(nextTaskNumber.current).padStart(3, "0")}`;
      nextTaskNumber.current += 1;

      setTasks((currentTasks) => [...currentTasks, { id, ...taskDetails }]);
    }

    setActiveTaskForm(null);
  }

  function handleToggleComplete(taskId) {
    // map() mantém o array e os objetos inalterados fora da tarefa selecionada.
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === "Concluída" ? "Pendente" : "Concluída",
            }
          : task,
      ),
    );
  }

  function handleStatusChange(taskId, status) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, status } : task,
      ),
    );
  }

  function handleDeleteTask(taskId) {
    const taskToDelete = tasks.find((task) => task.id === taskId);
    if (!taskToDelete) return;

    const confirmed = window.confirm(
      `Excluir a tarefa "${taskToDelete.title}"?`,
    );
    if (!confirmed) return;

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );

    if (
      activeTaskForm?.mode === "edit" &&
      activeTaskForm.taskId === taskId
    ) {
      setActiveTaskForm(null);
    }
  }

  const taskBeingEdited =
    activeTaskForm?.mode === "edit"
      ? tasks.find((task) => task.id === activeTaskForm.taskId)
      : undefined;
  const taskCounts = tasks.reduce(
    (counts, task) => ({
      total: counts.total + 1,
      pending: counts.pending + Number(task.status === "Pendente"),
      inProgress: counts.inProgress + Number(task.status === "Em andamento"),
      completed: counts.completed + Number(task.status === "Concluída"),
    }),
    { total: 0, pending: 0, inProgress: 0, completed: 0 },
  );
  const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      !normalizedSearch ||
      `${task.id} ${task.title}`
        .toLocaleLowerCase("pt-BR")
        .includes(normalizedSearch);
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });
  // A ordenação trabalha em uma cópia, sem mutar o estado original.
  const visibleTasks = [...filteredTasks].sort((first, second) => {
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
  const hasActiveFilters = Boolean(
    normalizedSearch ||
      statusFilter !== "all" ||
      priorityFilter !== "all" ||
      sortOrder !== "newest",
  );

  function handleClearFilters() {
    setSearch("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setSortOrder("newest");
  }

  return (
    <main className="app-shell">
      <Header />
      {storageNotice && (
        <p className="storage-notice" role="alert">
          {storageNotice}
        </p>
      )}

      <section className="welcome" aria-labelledby="page-title">
        <p className="eyebrow">VISÃO GERAL</p>
        <h1 id="page-title">Um passo de cada vez.</h1>
        <p className="welcome-copy">
          Organize suas prioridades e acompanhe o que precisa ser feito.
        </p>
      </section>

      <section className="tasks-section" aria-labelledby="tasks-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SEU DIA, COM MAIS FOCO</p>
            <h2 id="tasks-title">Tarefas</h2>
          </div>
          <div className="task-actions">
            <span className="task-count">
              {tasks.length} {tasks.length === 1 ? "tarefa" : "tarefas"}
            </span>
            <button
              className="add-task-button"
              type="button"
              aria-expanded={Boolean(activeTaskForm)}
              aria-controls={activeTaskForm ? "new-task-form" : undefined}
              onClick={() => handleOpenTaskForm({ mode: "create" })}
            >
              + Nova tarefa
            </button>
          </div>
        </div>

        <TaskIndicators counts={taskCounts} />

        <TaskFilters
          search={search}
          status={statusFilter}
          priority={priorityFilter}
          sortOrder={sortOrder}
          resultCount={visibleTasks.length}
          totalCount={tasks.length}
          hasActiveFilters={hasActiveFilters}
          onSearchChange={setSearch}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
          onSortChange={setSortOrder}
          onClear={handleClearFilters}
        />

        {activeTaskForm &&
          (activeTaskForm.mode === "create" || taskBeingEdited) && (
            <TaskForm
              key={taskBeingEdited?.id ?? "new-task"}
              task={taskBeingEdited}
              onCancel={() => setActiveTaskForm(null)}
              onSave={handleSaveTask}
            />
          )}

        {tasks.length === 0 ? (
          <p className="empty-state">Nenhuma tarefa cadastrada.</p>
        ) : visibleTasks.length === 0 ? (
          <p className="empty-state">
            Nenhuma tarefa corresponde à pesquisa e aos filtros.
          </p>
        ) : (
          <div className="task-list">
            {/* O ID mantém cada cartão associado à tarefa correta durante a renderização. */}
            {visibleTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isEditing={
                  activeTaskForm?.mode === "edit" &&
                  activeTaskForm.taskId === task.id
                }
                onToggleComplete={handleToggleComplete}
                onStatusChange={handleStatusChange}
                onEdit={(taskId) =>
                  handleOpenTaskForm({ mode: "edit", taskId })
                }
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

export default App;
