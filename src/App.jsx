import { useRef, useState } from "react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskCard from "./components/TaskCard.jsx";

// Sem persistência, a lista volta a estes dados iniciais ao recarregar a página.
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

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const nextTaskNumber = useRef(
    initialTasks.reduce((highestNumber, task) => {
      const taskNumber = Number(task.id.split("-")[1]);
      return Number.isInteger(taskNumber)
        ? Math.max(highestNumber, taskNumber)
        : highestNumber;
    }, 0) + 1,
  );

  function handleCreateTask(taskDetails) {
    const id = `TF-${String(nextTaskNumber.current).padStart(3, "0")}`;
    nextTaskNumber.current += 1;

    // O novo array preserva a imutabilidade do estado React.
    setTasks((currentTasks) => [...currentTasks, { id, ...taskDetails }]);
    setIsFormOpen(false);
  }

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
          <div className="task-actions">
            <span className="task-count">
              {tasks.length} {tasks.length === 1 ? "tarefa" : "tarefas"}
            </span>
            <button
              className="add-task-button"
              type="button"
              aria-expanded={isFormOpen}
              aria-controls={isFormOpen ? "new-task-form" : undefined}
              onClick={() => setIsFormOpen(true)}
            >
              + Nova tarefa
            </button>
          </div>
        </div>

        {isFormOpen && (
          <TaskForm
            onCancel={() => setIsFormOpen(false)}
            onCreate={handleCreateTask}
          />
        )}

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
