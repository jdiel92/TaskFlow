import { useState } from "react";

const statuses = ["Pendente", "Em andamento", "Concluída"];
export const TASK_FORM_ID = "task-form";

function TaskForm({ task, onSave, onCancel, onDirtyChange }) {
  const isEditing = Boolean(task);
  const initialValues = {
    title: task?.title ?? "",
    description: task?.description ?? "",
    priority: task?.priority ?? "Média",
    status: task?.status ?? "Pendente",
  };
  const [formValues, setFormValues] = useState(initialValues);
  const [titleError, setTitleError] = useState("");

  function handleFieldChange(field, value) {
    const nextValues = { ...formValues, [field]: value };
    setFormValues(nextValues);
    // Confirma somente quando há diferença em relação aos valores iniciais.
    onDirtyChange?.(
      Object.keys(initialValues).some(
        (key) => nextValues[key] !== initialValues[key],
      ),
    );

    if (field === "title" && value.trim()) setTitleError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    // trim() também bloqueia títulos compostos somente por espaços.
    const trimmedTitle = formValues.title.trim();
    if (!trimmedTitle) {
      setTitleError("Informe um título para a tarefa.");
      return;
    }

    onSave({
      title: trimmedTitle,
      description: formValues.description.trim(),
      priority: formValues.priority,
      status: formValues.status,
    });
  }

  return (
    <form
      className="task-form-panel"
      id={TASK_FORM_ID}
      aria-labelledby="task-form-title"
      noValidate
      onSubmit={handleSubmit}
    >
      <h3 id="task-form-title">
        {isEditing ? "Editar tarefa" : "Nova tarefa"}
      </h3>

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
            value={formValues.title}
            required
            aria-required="true"
            aria-invalid={Boolean(titleError)}
            aria-describedby={titleError ? "task-title-error" : undefined}
            onChange={(event) =>
              handleFieldChange("title", event.target.value)
            }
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
            value={formValues.description}
            onChange={(event) =>
              handleFieldChange("description", event.target.value)
            }
          />
        </div>

        <div className="form-field">
          <label htmlFor="task-priority">
            Prioridade <span aria-hidden="true">*</span>
          </label>
          <select
            id="task-priority"
            name="priority"
            value={formValues.priority}
            onChange={(event) =>
              handleFieldChange("priority", event.target.value)
            }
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
              value={formValues.status}
              onChange={(event) =>
                handleFieldChange("status", event.target.value)
              }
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
