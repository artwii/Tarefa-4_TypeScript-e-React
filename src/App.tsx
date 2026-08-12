import { useState } from "react";
import { type Task } from "./Task";
import { TaskContext } from "./contexts/TaskContext";
import { TaskRender } from "./components/TasksRender";
import plusIcon from "./assets/plus.png";
import "./App.css";

function App() {
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = () => {
    if (!description || !date) {
      alert("Complete todos os campos para adicionar a tarefa!");
      return;
    }
    const newTask: Task = {
      id: crypto.randomUUID(),
      description: description,
      date: date,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setDescription("");
    setDate("");
  };

  return (
    <TaskContext.Provider value={{ tasks, setTasks }}>
      <div className="container">
        <span className="title">Lista de Tarefas</span>
        <div className="inputs">
          <span>Adicionar tarefa:</span>
          <input
            type="text"
            className="description"
            placeholder="Descrição"
            maxLength={30}
            value={description}
            onChange={(descriptionInput) =>
              setDescription(descriptionInput.target.value)
            }
          />
          <input
            type="date"
            className="date"
            value={date}
            onChange={(dateInput) => setDate(dateInput.target.value)}
          />
          <button type="button" className="addBtn" onClick={addTask}>
            <img src={plusIcon} />
          </button>
        </div>
        <TaskRender />
      </div>
    </TaskContext.Provider>
  );
}

export default App;
