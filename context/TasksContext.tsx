import { createContext, useContext } from 'react';
// TODO: zaimportuj useState z 'react' gdy będziesz dodawać logikę

// Typ pojedynczego zadania
export type Task = {
  id: number;
  text: string;
  completed: boolean;
};

// Typ wartości przekazywanej przez Context
type TasksContextType = {
  tasks: Task[];
  addTask: (text: string) => void;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextType | null>(null);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  // TODO: dodaj stan listy zadań:
  //   const [tasks, setTasks] = useState<Task[]>([]);

  // TODO: dodaj funkcję addTask — tworzy nowe zadanie z Date.now() jako id
  //   i dodaje je do tablicy tasks przez setTasks

  // TODO: dodaj funkcję deleteTask — usuwa zadanie o podanym id przez filter

  // TODO: dodaj funkcję toggleTask — odwraca pole completed zadania o podanym id przez map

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
    throw new Error('useTasks musi być użyty wewnątrz TasksProvider');
  }
  return context;
}
