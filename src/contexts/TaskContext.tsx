import { createContext } from "react";
import { type Task } from "../Task";

export type TaskContextType = {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
};

export const TaskContext = createContext<TaskContextType | undefined>(
  undefined,
);
