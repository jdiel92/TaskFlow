const statuses = ["Pendente", "Em andamento", "Concluída"];
const priorities = ["Alta", "Média", "Baixa"];

function TaskFilters({
  search,
  status,
  priority,
  sortOrder,
  resultCount,
  totalCount,
  hasActiveFilters,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onSortChange,
  onClear,
}) {
  return (
    <>
      <section className="task-filters" aria-label="Pesquisa e filtros de tarefas">
        <div className="filter-field filter-field--search">
          <label htmlFor="task-search">Pesquisar por título ou ID</label>
          <input
            id="task-search"
            type="search"
            value={search}
            placeholder="Ex.: TF-001"
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="task-status-filter">Status</label>
          <select
            id="task-status-filter"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="all">Todos</option>
            {statuses.map((taskStatus) => (
              <option key={taskStatus} value={taskStatus}>
                {taskStatus}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="task-priority-filter">Prioridade</label>
          <select
            id="task-priority-filter"
            value={priority}
            onChange={(event) => onPriorityChange(event.target.value)}
          >
            <option value="all">Todas</option>
            {priorities.map((taskPriority) => (
              <option key={taskPriority} value={taskPriority}>
                {taskPriority}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="task-sort-order">Ordenar por</label>
          <select
            id="task-sort-order"
            value={sortOrder}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="newest">Mais recentes</option>
            <option value="oldest">Mais antigas</option>
            <option value="priority">Prioridade</option>
            <option value="title">Título (A–Z)</option>
          </select>
        </div>

        <button
          className="clear-filters-button"
          type="button"
          disabled={!hasActiveFilters}
          onClick={onClear}
        >
          Limpar filtros
        </button>
      </section>

      <p className="results-count" role="status" aria-live="polite">
        Exibindo {resultCount} de {totalCount} tarefas
      </p>
    </>
  );
}

export default TaskFilters;
