function CheckmarkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="brand-icon"
    >
      <path
        d="m5 12.5 4.5 4L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 2.8a9.2 9.2 0 1 0 9.2 9.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="TaskFlow, página inicial">
          <span className="brand-mark">
            <CheckmarkIcon />
          </span>
          <span>Task<span className="brand-accent">Flow</span></span>
        </a>
        <span className="topbar-label">Seu espaço de produtividade</span>
      </header>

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
          <span className="task-count">1 tarefa</span>
        </div>

        <article className="task-card">
          <div className="task-main">
            <span className="task-checkbox" aria-hidden="true" />
            <div className="task-content">
              <div className="task-labels">
                <span className="task-id">TF-001</span>
                <span className="status">
                  <span className="status-dot" />
                  Em andamento
                </span>
              </div>
              <h3>Inicialização e configuração do projeto TaskFlow</h3>
              <p>
                Preparar o ambiente de desenvolvimento e estabelecer a estrutura
                inicial da aplicação antes de implementar as funcionalidades.
              </p>
            </div>
          </div>
          <span className="priority">
            <span aria-hidden="true">↑</span> Prioridade alta
          </span>
        </article>
      </section>

      <footer className="page-footer">
        <span className="footer-mark"><CheckmarkIcon /></span>
        <span>Feito para ajudar você a seguir em frente.</span>
      </footer>
    </main>
  );
}

export default App;
