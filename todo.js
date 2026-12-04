
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add new task
function addTask() {

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task;

    // Complete task
    span.addEventListener("click", function() {
        span.classList.toggle("completed");
        saveTasks();
    });

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.addEventListener("click", function() {
        li.remove();
        saveTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    saveTasks();
}

// Save tasks in browser
function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

// Load saved tasks
window.onload = function() {
    taskList.innerHTML = localStorage.getItem("tasks") || "";
};
