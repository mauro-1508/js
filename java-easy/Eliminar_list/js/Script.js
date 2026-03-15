
let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

function addTask() {
    let taskText = taskInput.value.trim();
    
    if (taskText === "") {
        alert("Por favor, ingresa una tarea.");
        return;
    }

    let li = document.createElement("li");
    li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
    li.textContent = taskText;

    let deleteButton = document.createElement("button");
    deleteButton.classList.add("btn", "btn-danger", "btn-sm");
    deleteButton.textContent = "Eliminar";
    
    deleteButton.onclick = function() {
        li.remove(); 
    };

    li.appendChild(deleteButton);

    taskList.appendChild(li);

    taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});