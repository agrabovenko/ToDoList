const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");
    li.className = "todo-item";

    li.innerHTML = `
        <span>${taskText}</span>
        <span class="todo-date">${taskDate}</span>
    `;

    todoList.appendChild(li);

    taskInput.value = "";
    dateInput.value = "";
});
