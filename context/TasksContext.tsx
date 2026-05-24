import React, { createContext, useContext } from 'react';
// TODO Zadanie 2: zaimportuj useState z 'react' gdy będziesz dodawać logikę
// TODO Zadanie 2: zaimportuj AsyncStorage z '@react-native-async-storage/async-storage'

// Klucz pod którym będziesz zapisywać dane w AsyncStorage
// const STORAGE_KEY = 'todos';

// Typ pojedynczego zadania — taki sam jak w src/components/todo-list.tsx
type Todo = {
  id: string;
  text: string;
  done: boolean;
};

// Typ wartości przekazywanej przez Context
type TasksContextType = {
  todos: Todo[];
  addTodo: (text: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  isLoaded: boolean; // gotowe — student używa tego w Zadaniu 3 (ActivityIndicator)
};

const TasksContext = createContext<TasksContextType | null>(null);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  // TODO Zadanie 2 — Krok 2: dodaj stan listy zadań i flagę isLoaded:
  //   const [todos, setTodos] = useState<Todo[]>([]);
  //   const [isLoaded, setIsLoaded] = useState(false);

  // TODO Zadanie 2 — Krok 3: dodaj useEffect który wczytuje todos z AsyncStorage przy starcie
  //   useEffect z pustym [] — uruchamia się tylko raz przy montowaniu
  //   AsyncStorage.getItem(STORAGE_KEY) → JSON.parse → setTodos
  //   W bloku finally: setIsLoaded(true)

  // TODO Zadanie 2 — Krok 4: dodaj useEffect który zapisuje todos przy każdej zmianie
  //   useEffect z [todos, isLoaded] — uruchamia się gdy lista się zmieni
  //   Pierwsza linia: if (!isLoaded) return;
  //   AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos))

  // Funkcje addTodo, deleteTodo i toggleTodo są już zaimplementowane poniżej.
  // Gdy dodasz stan todos i setTodos powyżej, będą działać automatycznie.

  const addTodo = (text: string) => {
    // setTodos(prev => [...prev, { id: Date.now().toString(), text, done: false }]);
  };

  const deleteTodo = (id: string) => {
    // setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: string) => {
    // setTodos(prev => prev.map(todo =>
    //   todo.id === id ? { ...todo, done: !todo.done } : todo
    // ));
  };

  return (
    <TasksContext.Provider
      value={null as any}
      // TODO Zadanie 2 — Krok 5: zamień null as any na obiekt:
      // value={{ todos, addTodo, deleteTodo, toggleTodo, isLoaded }}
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
