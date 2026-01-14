const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const todoCount = document.getElementById("todoCount");
const filterBtns = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";
let theme = localStorage.getItem("theme") || "light";

// Apply theme on load
document.documentElement.setAttribute("data-theme", theme);

themeToggle.addEventListener("click", () => {
  theme = theme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
});

const colors = ["#fef9c3", "#fecaca", "#bfdbfe", "#bbf7d0", "#ddd6fe", "#ffd7ba"];

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
  updateCount();
}

function updateCount() {
  const activeCount = todos.filter(t => !t.completed).length;
  todoCount.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
}

// Render todos to the page
function renderTodos() {
  list.innerHTML = "";
  updateCount();

  const filteredTodos = todos.filter(todo => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  filteredTodos.forEach((todo) => {
    const originalIndex = todos.indexOf(todo);
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");
    
    // Assign a stable color based on index if not present
    if (!todo.color) {
      todo.color = colors[originalIndex % colors.length];
    }
    li.style.backgroundColor = todo.color;

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.addEventListener("click", () => toggleTodo(originalIndex));

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "&times;";
    deleteBtn.className = "delete";
    deleteBtn.title = "Delete task";
    deleteBtn.addEventListener("click", () => deleteTodo(originalIndex));

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// Add a new todo
function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, completed: false });
  input.value = "";
  saveTodos();
  renderTodos();
}

// Toggle completed state
function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
}

// Delete a todo
function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

// Event listeners
addBtn.addEventListener("click", addTodo);
clearBtn.addEventListener("click", () => {
  todos = todos.filter(t => !t.completed);
  saveTodos();
  renderTodos();
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderTodos();
  });
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

// Initial render
renderTodos();
