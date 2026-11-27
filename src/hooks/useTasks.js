import { useEffect, useRef, useState } from "react";
import initialTasks from "../data/initialTasks.js";
import {
  createTaskWithUniqueId,
  getNextTaskNumber,
  removeTaskById,
  updateTaskById,
} from "../utils/taskUtils.js";
import { loadTaskState, saveTaskState } from "../storage/taskStorage.js";

function useTasks() {
  const [storageLoad] = useState(loadTaskState);
  const [tasks, setTasks] = useState(
    () => storageLoad.tasks ?? initialTasks,
  );
  const [storageNotice, setStorageNotice] = useState(storageLoad.notice);
  const nextTaskNumber = useRef(
    storageLoad.nextTaskNumber ?? getNextTaskNumber(initialTasks),
  );

  useEffect(() => {
    if (!storageLoad.canPersist) return;

    const error = saveTaskState(tasks, nextTaskNumber.current);
    setStorageNotice(
      error
        ? "Não foi possível salvar no armazenamento do navegador. As alterações ficarão apenas nesta sessão."
        : null,
    );
  }, [tasks, storageLoad.canPersist]);

  function addTask(taskDetails) {
    const createdTask = createTaskWithUniqueId(
      tasks,
      taskDetails,
      nextTaskNumber.current,
    );
    nextTaskNumber.current = createdTask.nextTaskNumber;
    setTasks((currentTasks) => [
      ...currentTasks,
      createdTask.task,
    ]);
  }

  function editTask(taskId, taskDetails) {
    setTasks((currentTasks) =>
      updateTaskById(currentTasks, taskId, taskDetails),
    );
  }

  function toggleTaskComplete(taskId) {
    setTasks((currentTasks) =>
      updateTaskById(currentTasks, taskId, (task) => ({
        status: task.status === "Concluída" ? "Pendente" : "Concluída",
      })),
    );
  }

  function changeTaskStatus(taskId, status) {
    setTasks((currentTasks) =>
      updateTaskById(currentTasks, taskId, { status }),
    );
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) => removeTaskById(currentTasks, taskId));
  }

  return {
    tasks,
    storageNotice,
    addTask,
    editTask,
    toggleTaskComplete,
    changeTaskStatus,
    deleteTask,
  };
}

export default useTasks;
