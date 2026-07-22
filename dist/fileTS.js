"use strict";
const STORAGE_KEY = 'todos_fp';
// Pure function to retrieve todos from localStorage.
const getStoredTodos = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};
//  * Pure function to create a new Todo object without side effects.
const createTodo = (text) => ({
    id: crypto.randomUUID(), // Generate a unique ID
    text: text.trim()
});
//  * Pure function to add a new todo to the list, ensuring immutability (prepends the item).
const addTodoToList = (todos, newTodo) => [
    newTodo,
    ...todos
];
// Pure function to remove a todo by ID using filter instead of mutation (splice).
const removeTodoFromList = (todos, id) => todos.filter(todo => todo.id !== id);
// Impure side-effect function to persist todos in localStorage.
const saveTodos = (todos) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};
// Pure template function to generate HTML string for a single Todo item.
const createTodoTemplate = (todo) => `
  <li class="todo-item" data-id="${todo.id}">
      <span>${todo.text}</span>
      <button class="delete-btn" type="button">Delete</button>
  </li>
`;
//  * Renders the entire todo list into the DOM container.
const renderTodos = (container, todos) => {
    container.innerHTML = todos.map(createTodoTemplate).join('');
};
// Main application entry point.
const initApp = () => {
    // 1. DOM element selection with strict type casting
    const inputEl = document.querySelector('.todoInput');
    const addBtn = document.querySelector('.addBtn');
    const todoListEl = document.querySelector('.todoList');
    if (!inputEl || !addBtn || !todoListEl)
        return;
    // Encapsulate local state
    let currentTodos = getStoredTodos();
    // Helper function to synchronously update state, storage, and UI
    const updateState = (newTodos) => {
        currentTodos = newTodos;
        saveTodos(currentTodos);
        renderTodos(todoListEl, currentTodos);
    };
    // Add todo event handler
    const handleAdd = (event) => {
        event.preventDefault();
        const text = inputEl.value;
        if (text.trim() === '')
            return;
        const newTodo = createTodo(text);
        const updatedTodos = addTodoToList(currentTodos, newTodo);
        updateState(updatedTodos);
        inputEl.value = '';
        inputEl.focus();
    };
    // Delete todo event handler using Event Delegation
    const handleDelete = (event) => {
        const target = event.target;
        if (!target.classList.contains('delete-btn'))
            return;
        const itemEl = target.closest('.todo-item');
        const todoId = itemEl === null || itemEl === void 0 ? void 0 : itemEl.dataset.id;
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
//# sourceMappingURL=fileTS.js.map