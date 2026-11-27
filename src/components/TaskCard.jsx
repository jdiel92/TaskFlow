const prioritySymbols = {
  Alta: "↑",
  Média: "→",
  Baixa: "↓",
};

function TaskCard({
  task,
  isEditing,
  onToggleComplete,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const { id, title, description, priority, status } = task;

  return (
    <article className="task-card" aria-labelledby={`task-title-${id}`}>
      <div className="task-main">
        <input
          className="task-checkbox"
          type="checkbox"
          checked={status === "Concluída"}
          disabled={isEditing}
          aria-label={
            status === "Concluída"
              ? `Reabrir tarefa ${id}`
              : `Concluir tarefa ${id}`
          }
          onChange={() => onToggleComplete(id)}
        />
        <div className="task-content">
          <div className="task-labels">
            <span className="task-id">{id}</span>
            <span className="status" data-status={status}>
              <span className="status-dot" />
              {status}
            </span>
          </div>
          <h3 id={`task-title-${id}`}>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
      <div className="task-card-side">
        <span className="priority" data-priority={priority}>
          <span aria-hidden="true">{prioritySymbols[priority]}</span>
          Prioridade {priority.toLowerCase()}
        </span>
        <div className="task-card-controls">
          <select
            className="task-status-select"
            value={status}
            disabled={isEditing}
            aria-label={`Alterar status de ${title}`}
            onChange={(event) => onStatusChange(id, event.target.value)}
          >
            <option value="Pendente">Pendente</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Concluída">Concluída</option>
          </select>
          <button
            className="task-action-button"
            type="button"
            aria-label={`Editar tarefa ${id}`}
            disabled={isEditing}
            onClick={() => onEdit(id)}
          >
            Editar
          </button>
          <button
            className="task-action-button task-action-button--danger"
            type="button"
            aria-label={`Excluir tarefa ${id}`}
            onClick={() => onDelete(id)}
          >
            Excluir
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
