let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {

    const taskInput = document.getElementById("taskInput");
    const priority = document.getElementById("priority");
    const dueDate = document.getElementById("dueDate");

    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskInput.value,
        priority: priority.value,
        dueDate: dueDate.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    dueDate.value = "";

    displayTasks();
}

function displayTasks(){

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";

        li.innerHTML = `
        <div class="task-info ${task.completed ? 'completed' : ''}">
            <h3>${task.text}</h3>
            <p class="priority-${task.priority.toLowerCase()}">
                ${task.priority} Priority
            </p>
            <small>Due: ${task.dueDate || "No Date"}</small>
        </div>

        <div class="buttons">
            <button class="complete-btn"
            onclick="toggleComplete(${task.id})">
            ✓
            </button>

            <button class="edit-btn"
            onclick="editTask(${task.id})">
            Edit
            </button>

            <button class="delete-btn"
            onclick="deleteTask(${task.id})">
            Delete
            </button>
        </div>
        `;

        taskList.appendChild(li);
    });

    updateProgress();
}

function toggleComplete(id){

    tasks = tasks.map(task => {
        if(task.id === id){
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks();
    displayTasks();
}

function editTask(id){

    const task = tasks.find(t => t.id === id);

    const newTask = prompt("Edit Task", task.text);

    if(newTask !== null){
        task.text = newTask;
    }

    saveTasks();
    displayTasks();
}

function deleteTask(id){

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();
}

function updateProgress(){

    const completedTasks =
        tasks.filter(task => task.completed).length;

    const percentage =
        tasks.length === 0
        ? 0
        : (completedTasks / tasks.length) * 100;

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("progressText").innerText =
        Math.round(percentage) + "% Completed";
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}