const form = document.getElementById("userdata");
const taskList = document.getElementById("task-list");

document.addEventListener("DOMContentLoaded", showTasks);

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskname = document.getElementById("task-name").value;
    const priority = document.getElementById("priority-name").value;
    const date = document.getElementById("date").value;

    const task = { taskname, priority, date };

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    form.reset();
    showTasks();
});

function showTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    taskList.innerHTML = ""; 

    tasks.forEach((task) => {
        const div = document.createElement("div");
        div.innerHTML = `
            <p>
                <strong>${task.taskname}</strong>  
                | ${task.priority} priority  
                | Due: ${task.date}
            </p>
        `;

        taskList.appendChild(div);
    });
}

