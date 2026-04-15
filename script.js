const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

const todos = [];

function renderTodos() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    emptyItem.textContent = "No todos yet. Add one above.";
    todoList.appendChild(emptyItem);
    return;
  }

  todos.forEach((todo, index) => {
    const item = document.createElement("li");
    item.className = "todo-item";
    if (todo.completed) {
      item.classList.add("completed");
    }

    const label = document.createElement("label");
    label.className = "todo-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      renderTodos();
    });

    const text = document.createElement("span");
    text.textContent = todo.text;
    if (todo.completed) {
      text.className = "completed-text";
    }

    label.appendChild(checkbox);
    label.appendChild(text);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.addEventListener("click", () => {
      todos.splice(index, 1);
      renderTodos();
    });

    item.appendChild(label);
    item.appendChild(deleteButton);
    todoList.appendChild(item);
  });
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = todoInput.value.trim();
  if (!value) {
    return;
  }

  todos.push({ text: value, completed: false });
  todoInput.value = "";
  todoInput.focus();
  renderTodos();
});

renderTodos();
