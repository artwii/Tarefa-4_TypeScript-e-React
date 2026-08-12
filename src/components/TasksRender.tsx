import { useContext } from "react";
import { TaskContext } from "../contexts/TaskContext";
import checkIcon from "../assets/check.png";
import deleteIcon from "../assets/delete.png";
import "./TasksRender.css";

export function TaskRender() {
  const context = useContext(TaskContext);

  if (context === undefined) {
    return null;
  }

  if (context?.tasks.length === 0) {
    return (
      <>
        <span>Nenhuma tarefa para listar, adicione uma acima...</span>
      </>
    );
  }

  const deleteTask = (id: string) => {
    const remainingTasks = context.tasks.filter((task) => task.id != id);
    context.setTasks(remainingTasks);
  };

  const markDone = (id: string) => {
    const newList = context.tasks.map((task) => {
      if (task.id === id) {
        task.completed = !task.completed;
        return task;
      }
      return task;
    });
    context.setTasks(newList);
  };

  return (
    <div className="taskList">
      {context.tasks.map((task) => (
        <div className="taskItem" key={task.id}>
          <div className="taskInfo">
            <span
              className={`taskDescription ${task.completed ? "completed" : ""}`}
            >
              {task.description}
            </span>
            <span className="taskDate">
              {task.date.split("-").reverse().join("/")}
            </span>
          </div>
          <div className="taskActions">
            <button
              type="button"
              className="checkBtn"
              onClick={() => markDone(task.id)}
            >
              <img src={checkIcon} />
            </button>
            <button
              type="button"
              className="deleteBtn"
              onClick={() => deleteTask(task.id)}
            >
              <img src={deleteIcon} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
