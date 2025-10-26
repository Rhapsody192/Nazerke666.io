// Part 1 

// Task 0
console.log("Student: Your Full Name");
console.log("Group: Your Group");
alert("Hello, JavaScript World!");

// Task 1
const text = "Example string";
const num1 = 10;
const num2 = 4;
const boolVal = true;

console.log(text, num1, boolVal);
console.log("Addition:", num1 + num2);
console.log("Multiplication:", num1 * num2);
console.log("Concatenation:", "Result: " + (num1 + num2));

// Part 2

// Task 2
const changeTextBtn = document.getElementById("change-text-btn");
const changeParagraph = document.getElementById("change-paragraph");

changeTextBtn.addEventListener("click", function () {
  changeParagraph.textContent = "The text has been successfully changed!";
});

// Task 3
const changeBgBtn = document.getElementById("change-bg-btn");
const increaseFontBtn = document.getElementById("increase-font-btn");
const resetStyleBtn = document.getElementById("reset-style-btn");
const styleBox = document.getElementById("style-box");

changeBgBtn.addEventListener("click", function () {
  const colors = ["#FFF3E0", "#E8F5E9", "#E3F2FD", "#FFF0F6", "#FFFDE7"];
  const idx = Math.floor(Math.random() * colors.length);
  styleBox.style.backgroundColor = colors[idx];
  styleBox.style.borderColor = "#ccc";
});

increaseFontBtn.addEventListener("click", function () {
  const current = window.getComputedStyle(styleBox).fontSize;
  const sizeNum = parseFloat(current);
  styleBox.style.fontSize = (sizeNum + 2) + "px";
});

resetStyleBtn.addEventListener("click", function () {
  styleBox.style.backgroundColor = "";
  styleBox.style.fontSize = "";
  styleBox.style.borderColor = "";
});

// Task 4
const addItemBtn = document.getElementById("add-item-btn");
const removeItemBtn = document.getElementById("remove-item-btn");
const itemList = document.getElementById("item-list");

addItemBtn.addEventListener("click", function () {
  const li = document.createElement("li");
  const count = itemList.children.length + 1;
  li.textContent = "New Item " + count;
  itemList.appendChild(li);
});

removeItemBtn.addEventListener("click", function () {
  if (itemList.lastElementChild) {
    itemList.removeChild(itemList.lastElementChild);
  }
});

// Part 3 

// Task 5
const hoverBox = document.getElementById("hover-box");
hoverBox.addEventListener("mouseover", function () {
  hoverBox.style.backgroundColor = "#ffd54f";
});
hoverBox.addEventListener("mouseout", function () {
  hoverBox.style.backgroundColor = "";
});

// Task 6
const liveInput = document.getElementById("live-input");
const liveValue = document.getElementById("live-value");
liveInput.addEventListener("keyup", function (e) {
  liveValue.textContent = e.target.value;
});

// Task 7
const sampleForm = document.getElementById("sample-form");
const formError = document.getElementById("form-error");

sampleForm.addEventListener("submit", function (e) {
  e.preventDefault();
  formError.textContent = "";
  const name = document.getElementById("f-name").value.trim();
  const email = document.getElementById("f-email").value.trim();
  const pass = document.getElementById("f-pass").value.trim();

  if (!name || !email || !pass) {
    formError.textContent = "Please fill in all fields before submitting.";
    return;
  }

  formError.textContent = "Form submitted successfully (simulation).";
});

// Part 4 

// Task 8
const todoInput = document.getElementById("todo-input");
const addTaskBtn = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");
let tasks = [];

function renderTasks() {
  todoList.innerHTML = "";
  tasks.forEach((task, idx) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    li.dataset.index = idx;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.style.marginLeft = "8px";

    if (task.done) {
      li.classList.add("completed");
    }

    li.addEventListener("click", function () {
      tasks[idx].done = !tasks[idx].done;
      renderTasks();
    });

    delBtn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      tasks.splice(idx, 1);
      renderTasks();
    });

    li.appendChild(delBtn);
    todoList.appendChild(li);
  });
}

addTaskBtn.addEventListener("click", function () {
  const val = todoInput.value.trim();
  if (!val) return;
  tasks.push({ text: val, done: false });
  todoInput.value = "";
  renderTasks();
});

