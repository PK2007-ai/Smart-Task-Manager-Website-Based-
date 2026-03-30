let tasks = [];

// ➕ Add Task
function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value.trim();

    if (value === "") {
        document.getElementById("message").innerText = "Enter a task!";
        return;
    }

    tasks.push({
        title: value,
        completed: false,
        subtasks: []
    });

    input.value = "";
    document.getElementById("message").innerText = "";

    displayTasks();
}

// 📋 Display Tasks
function displayTasks() {
    let container = document.getElementById("taskContainer");
    container.innerHTML = "";

    tasks.forEach((task, index) => {

        let col = document.createElement("div");
        col.className = "col-md-4 mb-3";

        let completedBadge = task.completed
            ? `<span class="badge bg-success">✔ Completed</span>`
            : "";

        col.innerHTML = `
        <div class="card task-card shadow p-3">

            <h5>${task.title} ${completedBadge}</h5>

            <div class="mb-2">
                <small>Progress: <span id="progressText-${index}">0%</span></small>
                <div class="progress">
                    <div id="progressBar-${index}" class="progress-bar"></div>
                </div>
            </div>

            <div class="input-group mb-2">
                <input type="text" id="subInput-${index}" class="form-control" placeholder="Add subtask">
                <button class="btn btn-primary" onclick="addSubtask(${index})">+</button>
            </div>

            <ul class="list-group mb-2" id="subList-${index}"></ul>

            <div class="d-flex justify-content-between">
                <button class="btn btn-success btn-sm" onclick="toggleTask(${index})">✔</button>
                <button class="btn btn-danger btn-sm" onclick="deleteTask(${index})">Delete</button>
            </div>

        </div>
        `;

        container.appendChild(col);

        displaySubtasks(index);
        updateProgress(index);
    });

    updateDashboard();
}

// ➕ Add Subtask
function addSubtask(index) {
    let input = document.getElementById(`subInput-${index}`);
    let value = input.value.trim();

    if (value === "") return;

    tasks[index].subtasks.push({
        text: value,
        done: false
    });

    input.value = "";
    displayTasks();
}

// 📋 Display Subtasks
function displaySubtasks(index) {
    let list = document.getElementById(`subList-${index}`);
    list.innerHTML = "";

    tasks[index].subtasks.forEach((sub, i) => {
        let li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";

        li.innerHTML = `<span class="${sub.done ? 'subtask-done' : ''}">${sub.text}</span>`;

        let completeBtn = document.createElement("button");
        completeBtn.className = "btn btn-success btn-sm me-1";
        completeBtn.innerText = "✔";

        completeBtn.onclick = () => {
            sub.done = !sub.done;
            checkTaskCompletion(index);
            displayTasks();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-danger btn-sm";
        deleteBtn.innerText = "X";

        deleteBtn.onclick = () => {
            tasks[index].subtasks.splice(i, 1);
            checkTaskCompletion(index);
            displayTasks();
        };

        let div = document.createElement("div");
        div.appendChild(completeBtn);
        div.appendChild(deleteBtn);

        li.appendChild(div);
        list.appendChild(li);
    });
}

// 🔥 Auto Complete
function checkTaskCompletion(index) {
    let subs = tasks[index].subtasks;
    tasks[index].completed = subs.length > 0 && subs.every(s => s.done);
}

// 📊 Progress
function updateProgress(index) {
    let subs = tasks[index].subtasks;

    let total = subs.length;
    let done = subs.filter(s => s.done).length;

    let percent = total === 0 ? 0 : Math.round((done / total) * 100);

    let bar = document.getElementById(`progressBar-${index}`);
    let text = document.getElementById(`progressText-${index}`);

    bar.style.width = percent + "%";
    text.innerText = percent + "%";

    bar.classList.remove("bg-danger", "bg-warning", "bg-success");

    if (percent < 40) bar.classList.add("bg-danger");
    else if (percent < 80) bar.classList.add("bg-warning");
    else bar.classList.add("bg-success");
}

// 📊 Dashboard
function updateDashboard() {
    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("pendingTasks").innerText = total - completed;
}

// ✔ Toggle
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

// ❌ Delete
function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

// 🗑 Clear
function clearTasks() {
    tasks = [];
    displayTasks();
}

// 🌙 Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// ⌨ Enter Key
document.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        let active = document.activeElement;

        if (active.id === "taskInput") {
            addTask();
        } else if (active.id.startsWith("subInput-")) {
            let index = active.id.split("-")[1];
            addSubtask(index);
        }
    }
});

// 🔍 SAFE Search (FIXED)
let searchBox = document.getElementById("searchInput");

if (searchBox) {
    searchBox.addEventListener("input", function () {
        let value = this.value.toLowerCase();
        let cards = document.querySelectorAll(".task-card");

        cards.forEach(card => {
            let text = card.innerText.toLowerCase();
            card.parentElement.style.display =
                text.includes(value) ? "block" : "none";
        });
    });
}