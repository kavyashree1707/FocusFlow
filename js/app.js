// Show current date
const dateElement = document.getElementById("currentDate");
const today = new Date();
const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
dateElement.textContent = today.toLocaleDateString("en-US", options);

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
      <div>
        <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleTask(${index})">
        <span class="ms-2 ${task.completed ? "text-decoration-line-through text-muted" : ""}">
          ${task.text}
        </span>
      </div>
      <i class="fas fa-trash text-danger" style="cursor:pointer;" onclick="deleteTask(${index})"></i>
    `;

    taskList.appendChild(li);
  });

  updateProgress();
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  tasks.push({ text: text, completed: false });
  saveTasks();
  renderTasks();
  taskInput.value = "";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

addTaskBtn.addEventListener("click", addTask);

renderTasks();

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

function updateProgress() {
  if (tasks.length === 0) {
    progressBar.style.width = "0%";
    progressText.textContent = "0% completed";
    return;
  }

  const completedTasks = tasks.filter(task => task.completed).length;
  const percentage = Math.round((completedTasks / tasks.length) * 100);

  progressBar.style.width = percentage + "%";
  progressText.textContent = percentage + "% completed";
}

// dark mode toggle
const darkModeToggle = document.getElementById("darkModeToggle");

// Load saved theme
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode");
  darkModeToggle.classList.remove("fa-moon");
  darkModeToggle.classList.add("fa-sun");
}

// Toggle theme
darkModeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
    darkModeToggle.classList.remove("fa-moon");
    darkModeToggle.classList.add("fa-sun");
  } else {
    localStorage.setItem("darkMode", "disabled");
    darkModeToggle.classList.remove("fa-sun");
    darkModeToggle.classList.add("fa-moon");
  }
});