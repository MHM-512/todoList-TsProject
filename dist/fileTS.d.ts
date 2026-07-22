interface Todo {
    readonly id: string;
    readonly text: string;
}
declare const STORAGE_KEY = "todos_fp";
declare const getStoredTodos: () => readonly Todo[];
declare const createTodo: (text: string) => Todo;
declare const addTodoToList: (todos: readonly Todo[], newTodo: Todo) => readonly Todo[];
declare const removeTodoFromList: (todos: readonly Todo[], id: string) => readonly Todo[];
declare const saveTodos: (todos: readonly Todo[]) => void;
declare const createTodoTemplate: (todo: Todo) => string;
declare const renderTodos: (container: HTMLElement, todos: readonly Todo[]) => void;
declare const initApp: () => void;
//# sourceMappingURL=fileTS.d.ts.map