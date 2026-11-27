function TaskIndicators({ counts }) {
  const indicators = [
    { label: "Total", value: counts.total, tone: "total" },
    { label: "Pendentes", value: counts.pending, tone: "pending" },
    {
      label: "Em andamento",
      value: counts.inProgress,
      tone: "in-progress",
    },
    { label: "Concluídas", value: counts.completed, tone: "completed" },
  ];

  return (
    <section className="task-indicators" aria-label="Indicadores de tarefas">
      {indicators.map((indicator) => (
        <article
          className={`indicator-card indicator-card--${indicator.tone}`}
          key={indicator.label}
        >
          <p>{indicator.label}</p>
          <strong>{indicator.value}</strong>
        </article>
      ))}
    </section>
  );
}

export default TaskIndicators;
