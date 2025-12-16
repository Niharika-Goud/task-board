async function fetchTasks() {
  const res = await fetch("/api/tasks");
  return res.json();
}

async function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;

  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value })
  });

  input.value = "";
  loadTasks();
}

async function toggleTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "PUT" });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  loadTasks();
}

async function loadTasks() {
  const tasks = await fetchTasks();
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const completed = tasks.filter(t => t.completed).length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  document.getElementById("progressText").innerText = progress + "%";
  document.getElementById("progressBar").style.width = progress + "%";
  document.getElementById("celebration").classList.toggle("hidden", progress !== 100);

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center border p-2 rounded";

    li.innerHTML = `
      <span class="${task.completed ? "line-through text-gray-400" : ""}">
        ${task.completed ? "✅" : "⏳"} ${task.title}
      </span>
      <div class="flex gap-2">
        <input type="checkbox" ${task.completed ? "checked" : ""}
          onchange="toggleTask('${task.id}')" />
        <button onclick="deleteTask('${task.id}')">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

loadTasks();
