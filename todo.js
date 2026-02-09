//code for todo app
const container = document.querySelector(".container");
const inputPlace = document.querySelector(".addTask");
const btnAdd = document.querySelector(".taskBtn");
const taskList = document.querySelector(".taskList");
const searchInput = document.querySelector("#searchTask");

function saveTasks() {
  localStorage.setItem("todos", taskList.innerHTML);
}
function loadTasks() {
  taskList.innerHTML = localStorage.getItem("todos") || "";
  document.querySelectorAll(".taskList li").forEach((li) => {
    let taskValue = li.querySelector(".taskAdded");

    li.querySelector(".editTask").addEventListener("click", () => {
      taskValue.contentEditable = "true";
      taskValue.focus();
      saveTasks();
    });

    li.querySelector(".deleteTask").addEventListener("click", () => {
      taskList.removeChild(li);
      saveTasks();
    });
    li.querySelector(".markComplete").addEventListener("click", () => {
      taskValue.style.textDecoration = "line-through";
      saveTasks();
    });
  });
}

btnAdd.addEventListener("click", (e) => {
  e.preventDefault();
  let inputValue = inputPlace.value.trim().toLowerCase();
  if (inputValue == "") {
    inputPlace.classList.add("border");
    setTimeout(() => {
      inputPlace.classList.remove("border");
    }, 1000);
  } else {
    const taskName = document.querySelectorAll(".taskList li .taskAdded");
    let duplicate = false;

    taskName.forEach((t) => {
      if (t.textContent.toLowerCase() === inputValue) {
        duplicate = true;
        t.parentElement.classList.add("shakeEffect");
        setTimeout(() => {
          t.parentElement.classList.remove("shakeEffect");
        }, 1000);
      }
    });

    if (duplicate) {
      inputPlace.value = "";
      return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
<span class="taskAdded"></span>
<button aria-label="Edit task" class="editTask"><i class="fas fa-edit"></i></button>
<button aria-label="Delete task" class="deleteTask"><i class="fas fa-times"></i></button>
<button aria-label="Mark complete"  class="markComplete"><i class="fas fa-check"></i></button>

`;
    let taskValue = li.querySelector(".taskAdded");
    taskValue.innerHTML = inputValue;
    taskList.appendChild(li);
    inputPlace.value = "";

    let editTask = li.querySelector(".editTask");
    editTask.addEventListener("click", () => {
      taskValue.contentEditable = "true";
      taskValue.focus();
      saveTasks();
    });
    let dateSpan = document.createElement("span");
    let today = new Date();
    dateSpan.style.color = "#134";
    dateSpan.style.fontWeight = "900";
    dateSpan.style.marginLeft = "8px";
    dateSpan.textContent = today.toLocaleDateString();
    li.appendChild(dateSpan);
  
    let deleteTask = li.querySelector(".deleteTask");
    deleteTask.addEventListener("click", () => {
      taskList.removeChild(li);
      saveTasks();
    });

    let markComplete = li.querySelector(".markComplete");
    markComplete.addEventListener("click", () => {
      taskValue.style.textDecoration = "line-through";
      markComplete.textContent = "Completed";
      markComplete.style.color = "#45a049";
      markComplete.style.fontWeight = "900";
      saveTasks();
    });
    saveTasks();
  }
});

searchInput.addEventListener("keyup", () => {
  let searchText = searchInput.value.toLowerCase();
  const tasks = document.querySelectorAll(".taskList li");

  tasks.forEach((li) => {
    const taskText = li.querySelector(".taskAdded").textContent.toLowerCase();

    if (taskText.includes(searchText)) {
      li.style.display = "flex";
    } else {
      li.style.display = "none";
    }
  });
});



let dayPlace = document.querySelector(".dayName");
let dayTime = new Date();
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

let todayName = days[dayTime.getDay()];
dayPlace.textContent = todayName;



window.addEventListener("DOMContentLoaded", loadTasks);
