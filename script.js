
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// Mengambil data dari localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Menyimpan tugas
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Menampilkan tugas
function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Tombol selesai
        const doneButton = document.createElement("button");
        doneButton.textContent = task.completed ? "Batal" : "Selesai";

        doneButton.addEventListener("click", function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            showTasks();
        });

        // Tombol hapus
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Hapus";
        deleteButton.classList.add("delete");

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        li.appendChild(span);
        li.appendChild(doneButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

// Menambahkan tugas
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        message.textContent = "Tugas tidak boleh kosong!";
        return;
    }

    message.textContent = "";

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    showTasks();
}

// Tombol tambah
addButton.addEventListener("click", addTask);

// Menampilkan tugas saat halaman dibuka
showTasks();
