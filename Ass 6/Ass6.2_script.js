
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.innerHTML = task;

    checkbox.onchange = function() {
        span.classList.toggle("completed");
        updateCount();
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function() {
        li.remove();
        updateCount();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateCount();
}

function updateCount() {

    let tasks = document.querySelectorAll("#taskList li");
    let completed = document.querySelectorAll(
        "#taskList input:checked"
    );

    document.getElementById("total").innerHTML =
        "Total Tasks: " + tasks.length;

    document.getElementById("completed").innerHTML =
        "Completed: " + completed.length;
}
