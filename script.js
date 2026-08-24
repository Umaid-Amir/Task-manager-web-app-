
let tasks = loadTasks();
let currentFilter = "all";


const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const filters = document.getElementById("filters");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

const statTotal = document.getElementById("statTotal");
const statActive = document.getElementById("statActive");
const statDone = document.getElementById("statDone");


function loadTasks() {
  const saved = localStorage.getItem("taskflow_tasks");
  return saved ? JSON.parse(saved) : [];
}

function saveTasks() {
  localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
}


function addTask(text, priority) {
  const newTask = {
    id: Date.now(),       
    text: text.trim(),
    priority,              
    completed: false,
  };
  tasks.push(newTask);
  saveTasks();
  render();
}


function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    render();
  }
}


function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}


function clearCompleted() {
  tasks = tasks.filter((t) => !t.completed);
  saveTasks();
  render();
}


function getFilteredTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.completed);
  if (currentFilter === "completed") return tasks.filter((t) => t.completed);
  return tasks; 
}


function render() {
  const filtered = getFilteredTasks();

  taskList.innerHTML = "";

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task" + (task.completed ? " is-completed" : "");

    li.innerHTML = `
      <input type="checkbox" class="task__checkbox" ${task.completed ? "checked" : ""} />
      <span class="task__text">${escapeHTML(task.text)}</span>
      <span class="task__priority task__priority--${task.priority}">${task.priority}</span>
      <button class="task__delete" title="Delete task">&times;</button>
    `;

    
    li.querySelector(".task__checkbox").addEventListener("click", () => toggleTask(task.id));
    li.querySelector(".task__delete").addEventListener("click", () => deleteTask(task.id));

    taskList.appendChild(li);
  });

  
  emptyState.classList.toggle("is-visible", filtered.length === 0);

  updateStats();
}


function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}


function updateStats() {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const active = total - done;

  statTotal.textContent = total;
  statActive.textContent = active;
  statDone.textContent = done;
}


taskForm.addEventListener("submit", (e) => {
  e.preventDefault(); 
  const text = taskInput.value.trim();
  if (!text) return;

  addTask(text, priorityInput.value);

  taskInput.value = "";
  taskInput.focus();
});


filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn || btn.id === "clearCompletedBtn") return;

  currentFilter = btn.dataset.filter;

  
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");

  render();
});


clearCompletedBtn.addEventListener("click", clearCompleted);

render();