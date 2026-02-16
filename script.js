function addTask() {
    let taskInput = document.getElementById("taskInput");
    let dateInput = document.getElementById("dateInput");
    let taskList = document.getElementById("taskList");

    if(taskInput.value === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = taskInput.value + " - " + dateInput.value +
    " <button onclick='this.parentElement.remove()'>Delete</button>";

    taskList.appendChild(li);

    taskInput.value = "";
}
