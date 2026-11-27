import { useState } from "react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import TaskFilters from "./components/TaskFilters.jsx";
import TaskForm, { TASK_FORM_ID } from "./components/TaskForm.jsx";
import TaskIndicators from "./components/TaskIndicators.jsx";
import TaskCard from "./components/TaskCard.jsx";
import useTaskFilters from "./hooks/useTaskFilters.js";
import useTasks from "./hooks/useTasks.js";

function App() {
  const {
    tasks,
    storageNotice,
    addTask,
    editTask,
    toggleTaskComplete,
    changeTaskStatus,
    deleteTask,
  } = useTasks();
  const taskFilters = useTaskFilters(tasks);
  const [activeTaskForm, setActiveTaskForm] = useState(null);
  const [isTaskFormDirty, setIsTaskFormDirty] = useState(false);
  const isCreateFormOpen = activeTaskForm?.mode === "create";

  function handleOpenTaskForm(nextForm) {
    const isSameForm =
      activeTaskForm?.mode === nextForm.mode &&
      (nextForm.mode === "create" ||
        activeTaskForm.taskId === nextForm.taskId);

    if (isSameForm) return;
    if (
      activeTaskForm &&
      isTaskFormDirty &&
      !window.confirm("Descartar as alterações não salvas do formulário atual?")
    ) {
      return;
    }

    setIsTaskFormDirty(false);
    setActiveTaskForm(nextForm);
  }

  // Fecha após operações concluídas sem pedir descarte de alterações.
  function closeTaskForm() {
    setIsTaskFormDirty(false);
    setActiveTaskForm(null);
  }

  function handleCancelTaskForm() {
    if (
      isTaskFormDirty &&
      !window.confirm("Descartar as alterações não salvas do formulário atual?")
    ) {
      return;
    }

    closeTaskForm();
  }

  function handleSaveTask(taskDetails) {
    if (activeTaskForm?.mode === "edit") {
      editTask(activeTaskForm.taskId, taskDetails);
    } else {
      addTask(taskDetails);
    }

    closeTaskForm();
  }

  function handleDeleteTask(taskId) {
    const taskToDelete = tasks.find((task) => task.id === taskId);
    if (!taskToDelete) return;

    const confirmed = window.confirm(
      `Excluir a tarefa "${taskToDelete.title}"?`,
    );
    if (!confirmed) return;

    deleteTask(taskId);

    if (
      activeTaskForm?.mode === "edit" &&
      activeTaskForm.taskId === taskId
    ) {
      closeTaskForm();
    }
  }

  const taskBeingEdited =
    activeTaskForm?.mode === "edit"
      ? tasks.find((task) => task.id === activeTaskForm.taskId)
      : undefined;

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
              aria-expanded={isCreateFormOpen}
              aria-controls={isCreateFormOpen ? TASK_FORM_ID : undefined}
              onClick={() => handleOpenTaskForm({ mode: "create" })}
            >
              + Nova tarefa
            </button>
          </div>
        </div>

        <TaskIndicators counts={taskFilters.taskCounts} />

        <TaskFilters
          search={taskFilters.search}
          status={taskFilters.status}
          priority={taskFilters.priority}
          sortOrder={taskFilters.sortOrder}
          resultCount={taskFilters.visibleTasks.length}
          totalCount={tasks.length}
          hasActiveFilters={taskFilters.hasActiveFilters}
          onSearchChange={taskFilters.setSearch}
          onStatusChange={taskFilters.setStatus}
          onPriorityChange={taskFilters.setPriority}
          onSortChange={taskFilters.setSortOrder}
          onClear={taskFilters.clearFilters}
        />

        {activeTaskForm &&
          (activeTaskForm.mode === "create" || taskBeingEdited) && (
            <TaskForm
              key={taskBeingEdited?.id ?? "new-task"}
              task={taskBeingEdited}
              onCancel={handleCancelTaskForm}
              onSave={handleSaveTask}
              onDirtyChange={setIsTaskFormDirty}
            />
          )}

        {tasks.length === 0 ? (
          <p className="empty-state">Nenhuma tarefa cadastrada.</p>
        ) : taskFilters.visibleTasks.length === 0 ? (
          <p className="empty-state">
            Nenhuma tarefa corresponde à pesquisa e aos filtros.
          </p>
        ) : (
          <div className="task-list">
            {/* O ID mantém cada cartão associado à tarefa correta durante a renderização. */}
            {taskFilters.visibleTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isEditing={
                  activeTaskForm?.mode === "edit" &&
                  activeTaskForm.taskId === task.id
                }
                onToggleComplete={toggleTaskComplete}
                onStatusChange={changeTaskStatus}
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
