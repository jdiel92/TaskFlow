import { useState } from "react";

const statuses = ["Pendente", "Em andamento", "Concluída"];

function TaskForm({ task, onSave, onCancel }) {
  const isEditing = Boolean(task);
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [priority, setPriority] = useState(task?.priority ?? "Média");
  const [status, setStatus] = useState(task?.status ?? "Pendente");
  const [titleError, setTitleError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // trim() também bloqueia títulos compostos somente por espaços.
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setTitleError("Informe um título para a tarefa.");
      return;
    }

    onSave({
      title: trimmedTitle,
      description: description.trim(),
      priority,
      status,
    });
  }

  return (
    <form
      className="task-form-panel"
      id="new-task-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <h3>{isEditing ? "Editar tarefa" : "Nova tarefa"}</h3>

      <div className="task-form-grid">
        <div className="form-field form-field--full">
          <label htmlFor="task-title">
            Título da tarefa <span aria-hidden="true">*</span>
          </label>
          <input
            autoFocus
            id="task-title"
            name="title"
            type="text"
            value={title}
            required
            aria-required="true"
            aria-invalid={Boolean(titleError)}
            aria-describedby={titleError ? "task-title-error" : undefined}
            onChange={(event) => {
              const nextTitle = event.target.value;
              setTitle(nextTitle);
              if (nextTitle.trim()) setTitleError("");
            }}
          />
          {titleError && (
            <p className="form-error" id="task-title-error" role="alert">
              {titleError}
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="task-description">Descrição</label>
          <textarea
            id="task-description"
            name="description"
            rows="3"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="task-priority">
            Prioridade <span aria-hidden="true">*</span>
          </label>
          <select
            id="task-priority"
            name="priority"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
          >
            <option value="Alta">Alta</option>
            <option value="Média">Média</option>
            <option value="Baixa">Baixa</option>
          </select>
        </div>

        <div className="form-field">
          {isEditing ? (
            <label className="form-label" htmlFor="task-status">
              Status
            </label>
          ) : (
            <span className="form-label">Status inicial</span>
          )}
          {isEditing ? (
            <select
              id="task-status"
              name="status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              {statuses.map((taskStatus) => (
                <option key={taskStatus} value={taskStatus}>
                  {taskStatus}
                </option>
              ))}
            </select>
          ) : (
            <span className="initial-status">
              <span className="status-dot" />
              Pendente
            </span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button
          className="secondary-button"
          type="button"
          onClick={onCancel}
        >
          Cancelar
        </button>
        <button className="primary-button" type="submit">
          {isEditing ? "Salvar alterações" : "Criar tarefa"}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
