let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("taskList");
let ding = new Audio("audio.wav");

window.onload = loadTasks;

addBtn.addEventListener("click", function () {
    let text = input.value.trim();
    if (text === "") return;

    addTask(text);
    saveTasks();
    input.value = "";
});

function addTask(text, done) {
    let li = document.createElement("li");
    li.textContent = text;

    if (done === true) {
        li.classList.add("done");
    }

    li.addEventListener("click", function (event) {
        if (event.target.classList.contains("deleteBtn")) {
            return;
        }

        li.classList.toggle("done");
        saveTasks();

        if (li.classList.contains("done")) {
            ding.currentTime = 0;
            ding.play();
        } else {
            stopSound();
        }
    });

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.className = "deleteBtn";
    delBtn.textContent = "Delete";

    delBtn.addEventListener("click", function () {
        stopSound();
        li.remove();
        saveTasks();
    });

    li.appendChild(delBtn);
    list.appendChild(li);
}

function stopSound() {
    ding.pause();
    ding.currentTime = 0;
}

// localStorage
function saveTasks() {
    let tasks = [];
    let items = document.querySelectorAll("li");

    for (let i = 0; i < items.length; i++) {
        let text = items[i].childNodes[0].nodeValue.trim();

        tasks.push({
            text: text,
            done: items[i].classList.contains("done")
        });
    }

    localStorage.setItem("todoList", JSON.stringify(tasks));
}

function loadTasks() {
    let stored = JSON.parse(localStorage.getItem("todoList")) || [];

    for (let i = 0; i < stored.length; i++) {
        addTask(stored[i].text, stored[i].done);
    }
}