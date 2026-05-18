import { createContext, useContext } from "react";
// TODO: zaimportuj useState z 'react' gdy będziesz dodawać logikę

// Typ pojedynczego zadania
type Todo = {
  id: string;
  text: string;
  done: boolean;
};

// Typ wartości przekazywanej przez Context
type TasksContextType = {
  tasks: Todo[];
  addTask: (text: string) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
};

const TasksContext = createContext<TasksContextType | null>(null);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  // TODO: dodaj stan listy zadań:
  //   const [tasks, setTasks] = useState<Todo[]>([]);

  // TODO: dodaj funkcję addTask — tworzy nowe zadanie z Date.now() jako id
  //   i dodaje je do tablicy tasks przez setTasks

  // TODO: dodaj funkcję deleteTask — usuwa zadanie o podanym id przez filter

  // TODO: dodaj funkcję toggleTask — odwraca pole done zadania o podanym id przez map

  return (
    <TasksContext.Provider
      value={null as any}
      // TODO: zamień null as any na obiekt { tasks, addTask, deleteTask, toggleTask }
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextType {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks musi być użyty wewnątrz TasksProvider");
  }
  return context;
}
