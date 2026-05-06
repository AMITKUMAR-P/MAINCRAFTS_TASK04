const addTaskBtn = document.getElementById("addTaskBtn");
const tasksContainer = document.getElementById("tasksContainer");
const errorMsg = document.getElementById("errorMsg");

// Load tasks when page opens
document.addEventListener("DOMContentLoaded", loadTasks);

// Add Task
addTaskBtn.addEventListener("click", () => {

    const title = document.getElementById("taskTitle").value.trim();
    const desc = document.getElementById("taskDesc").value.trim();
    const priority = document.getElementById("taskPriority").value;

    // Validation
    if(title === "" || desc === "" || priority === ""){
        errorMsg.textContent = "Please fill all fields!";
        return;
    }

    errorMsg.textContent = "";

    // Create task object
    const task = {
        id: Date.now(),
        title,
        desc,
        priority
    };

    // Get existing tasks
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Add new task
    tasks.push(task);

    // Save to localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Display task
    displayTask(task);

    // Clear fields
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("taskPriority").value = "";
});

// Display Task
function displayTask(task){

    const taskCard = document.createElement("div");
    taskCard.classList.add("task-card");

    let priorityClass = "";

    if(task.priority === "High"){
        priorityClass = "high";
    }
    else if(task.priority === "Medium"){
        priorityClass = "medium";
    }
    else{
        priorityClass = "low";
    }

    taskCard.innerHTML = `
        <h3>${task.title}</h3>
        <p>${task.desc}</p>

        <span class="priority ${priorityClass}">
            ${task.priority} Priority
        </span>

        <br>

        <button class="delete-btn" onclick="deleteTask(${task.id})">
            Delete
        </button>
    `;

    tasksContainer.appendChild(taskCard);
}

// Load Tasks
function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasksContainer.innerHTML = "";

    tasks.forEach(task => {
        displayTask(task);
    });
}

// Delete Task
function deleteTask(id){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(task => task.id !== id);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
}