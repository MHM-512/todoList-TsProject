// 1. Type definitions
interface Todo {
  readonly id: string;
  readonly text: string;
}

const STORAGE_KEY = 'todos_fp';


// Pure function to retrieve todos from localStorage.

const getStoredTodos = (): readonly Todo[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};


//  * Pure function to create a new Todo object without side effects.

const createTodo = (text: string): Todo => ({
  id: crypto.randomUUID(), // Generate a unique ID
  text: text.trim()
});


//  * Pure function to add a new todo to the list, ensuring immutability (prepends the item).

const addTodoToList = (todos: readonly Todo[], newTodo: Todo): readonly Todo[] => [
  newTodo,
  ...todos
];


// Pure function to remove a todo by ID using filter instead of mutation (splice).

const removeTodoFromList = (todos: readonly Todo[], id: string): readonly Todo[] =>
  todos.filter(todo => todo.id !== id);


// Impure side-effect function to persist todos in localStorage.

const saveTodos = (todos: readonly Todo[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};


// Pure template function to generate HTML string for a single Todo item.

const createTodoTemplate = (todo: Todo): string => `
  <li class="todo-item" data-id="${todo.id}">
      <span>${todo.text}</span>
      <button class="delete-btn" type="button">Delete</button>
  </li>
`;


//  * Renders the entire todo list into the DOM container.
 
const renderTodos = (container: HTMLElement, todos: readonly Todo[]): void => {
  container.innerHTML = todos.map(createTodoTemplate).join('');
};

// Main application entry point.

const initApp = (): void => {
  // 1. DOM element selection with strict type casting
  const inputEl = document.querySelector('.todoInput') as HTMLInputElement | null;
  const addBtn = document.querySelector('.addBtn') as HTMLButtonElement | null;
  const todoListEl = document.querySelector('.todoList') as HTMLUListElement | null;

  if (!inputEl || !addBtn || !todoListEl) return;

  // Encapsulate local state
  let currentTodos: readonly Todo[] = getStoredTodos();

  // Helper function to synchronously update state, storage, and UI
  const updateState = (newTodos: readonly Todo[]): void => {
    currentTodos = newTodos;
    saveTodos(currentTodos);
    renderTodos(todoListEl, currentTodos);
  };

  // Add todo event handler
  const handleAdd = (event: Event): void => {
    event.preventDefault();
    const text = inputEl.value;

    if (text.trim() === '') return;

    const newTodo = createTodo(text);
    const updatedTodos = addTodoToList(currentTodos, newTodo);

    updateState(updatedTodos);

    inputEl.value = '';
    inputEl.focus();
  };

  // Delete todo event handler using Event Delegation
  const handleDelete = (event: MouseEvent): void => {
    const target = event.target as HTMLElement;
    
    if (!target.classList.contains('delete-btn')) return;

    const itemEl = target.closest('.todo-item') as HTMLLIElement | null;
    const todoId = itemEl?.dataset.id;

    if (todoId) {
      const updatedTodos = removeTodoFromList(currentTodos, todoId);
      updateState(updatedTodos);
    }
  };

  // Attach event listeners
  addBtn.addEventListener('click', handleAdd);
  todoListEl.addEventListener('click', handleDelete);

  // Initial render on load
  renderTodos(todoListEl, currentTodos);
};

// Run the application when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initApp);
