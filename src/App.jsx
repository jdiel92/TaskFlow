import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import TaskCard from "./components/TaskCard.jsx";

// Dados estáticos desta etapa; cadastro, edição e persistência ficam para depois.
const tasks = [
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

function App() {
  return (
    <main className="app-shell">
      <Header />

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
          <span className="task-count">
            {tasks.length} {tasks.length === 1 ? "tarefa" : "tarefas"}
          </span>
        </div>

        <div className="task-list">
          {/* O ID mantém cada cartão associado à tarefa correta durante a renderização. */}
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default App;
