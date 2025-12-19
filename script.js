const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

let todos = loadTodos();

/* ---------- Storage ---------- */
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}

/* ---------- CRUD ---------- */
function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: Date.now(),
    text,
    completed: false,
  });

  input.value = "";
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

function editTodo(id) {
  const todo = todos.find((t) => t.id === id);
  const newText = prompt("Edit todo show:", todo.text);

  if (newText && newText.trim() !== "") {
    todo.text = newText.trim();
    saveTodos();
    renderTodos();
  }
}

function toggleComplete(id) {
  const todo = todos.find((t) => t.id === id);
  todo.completed = !todo.completed;
  saveTodos();
  renderTodos();
}

/* ---------- Render ---------- */
function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center bg-gray-100 px-3 py-2 rounded";

    li.innerHTML = `
      <span
        onclick="toggleComplete(${todo.id})"
        class="flex-1 cursor-pointer ${
          todo.completed ? "line-through text-gray-400" : ""
        }"
      >
        ${todo.text}
      </span>

      <div class="flex gap-2">
        <button
          onclick="editTodo(${todo.id})"
          class="text-blue-500 hover:text-blue-700"
        >
          Edit
        </button>
        <button
          onclick="deleteTodo(${todo.id})"
          class="text-red-500 hover:text-red-700"
        >
          ✕
        </button>
      </div>
    `;

    list.appendChild(li);
  });
}

/* ---------- Init ---------- */
renderTodos();
