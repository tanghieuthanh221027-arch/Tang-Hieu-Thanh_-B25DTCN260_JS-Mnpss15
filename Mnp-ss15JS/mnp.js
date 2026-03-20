const todoList = [];
let taskID = 1;

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const btn = document.getElementById("addBtn");
const completedCount = document.getElementById("completedCount");
const totalCount = document.getElementById("totalCount");

btn.addEventListener("click", addNewTask);

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addNewTask();
    }
});

function addNewTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter the job title!");
        return;
    }

    const newTask = {
        id: taskID++,
        name: taskName,
        completed: false
    };

    todoList.push(newTask);

    taskInput.value = "";
    taskInput.focus();

    renderTask();
    updateCount();
}

function renderTask() {

    taskList.innerHTML = "";

    if (todoList.length === 0) {
        taskList.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">📋</div>
            <div class="empty-state-text">
                Chưa có công việc nào. Hãy thêm công việc mới!
            </div>
        </div>`;
        updateCount();
        return;
    }

    let showList = document.createElement("div");

    todoList.forEach(task => {
        showList.innerHTML += `
        <div class="task-item">
            <input type="checkbox" class="task-checkbox"${task.completed ? "checked" : ""} onchange="toggleTask(${task.id})">

            <span class="task-text" id="task-name-${task.id}"style="${task.completed ? "text-decoration: line-through; opacity:0.6;" : ""}">${task.name}</span>

            <div class="task-actions">
                <button class="btn-edit" onclick="updateTask(${task.id})">✏️ Sửa</button>
                <button class="btn-delete" onclick="deleteTask(${task.id})">🗑️ Xóa</button>
            </div>
        </div>`;
    });
    taskList.appendChild(showList);
    updateCount();
}

function toggleTask(id) {
    const task = todoList.find(task => task.id === id);
    task.completed = !task.completed;
    renderTask();
    updateCount();
}

function deleteTask(id) {
    const confirmDelete = confirm(`Do you want to delete this task ?`);
    if (!confirmDelete) return;
    const index = todoList.findIndex(task => task.id === id);
    if (index !== -1) {
        todoList.splice(index, 1);
    }
    renderTask();
    updateCount();
}

function updateTask(id) {
    const task = todoList.find(task => task.id === id);
    const span = document.getElementById(`task-name-${id}`);
    const input = document.createElement("input");
    input.type = "text";
    input.value = task.name;
    span.replaceWith(input);
    input.focus();
    input.select();
    function saveTask() {
        const newValue = input.value.trim();
        if (newValue === "") {
            alert("Name of task can't be blank!");
            return;
        }
        task.name = newValue;
        renderTask();
    }
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            saveTask();
        }
    });
}

function updateCount() {

    let total = todoList.length;
    let totalComplete = todoList.filter(task => task.completed).length;

    totalCount.textContent = total;
    completedCount.textContent = totalComplete;

    const completeAll = document.querySelector(".completeAll");

    if (completeAll) {
        if (total > 0 && total === totalComplete) {
            completeAll.style.display = "block";
        } else {
            completeAll.style.display = "none";
        }
    }
}

document.addEventListener("DOMContentLoaded", renderTask);
