const prioritySymbols = {
  Alta: "↑",
  Média: "→",
  Baixa: "↓",
};

function TaskCard({ task }) {
  const { id, title, description, priority, status } = task;

  return (
    <article className="task-card" aria-labelledby={`task-title-${id}`}>
      <div className="task-main">
        <span
          className={`task-checkbox${status === "Concluída" ? " task-checkbox--completed" : ""}`}
          aria-hidden="true"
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
      <span className="priority" data-priority={priority}>
        <span aria-hidden="true">{prioritySymbols[priority]}</span>
        Prioridade {priority.toLowerCase()}
      </span>
    </article>
  );
}

export default TaskCard;
