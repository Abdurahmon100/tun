const addBtn = document.getElementById("addBtn");
const themeBtn = document.getElementById("themeBtn");
const todoList = document.getElementById("todoList");
const search = document.getElementById("search");

// ✅ Dark Mode
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// ✅ Taskni qo‘shish
addBtn.addEventListener("click", () => {
  let text = search.value.trim();
  if (text === "") return;

  let li = document.createElement("li");
  li.innerHTML = `
    <input type="checkbox">
    <span>${text}</span>
    <button class="edit">✏️</button>
    <button class="delete">🗑️</button>
  `;
  todoList.appendChild(li);
  search.value = "";
});

// ✅ Task ustida ishlash (Delete, Edit, Check)
todoList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.remove();
  }
  if (e.target.classList.contains("edit")) {
    let span = e.target.parentElement.querySelector("span");
    let newText = prompt("Edit note:", span.textContent);
    if (newText) span.textContent = newText;
  }
  if (e.target.type === "checkbox") {
    let span = e.target.parentElement.querySelector("span");
    span.classList.toggle("checked", e.target.checked);
  }
});

// ✅ Qidiruv
search.addEventListener("keyup", () => {
  let filter = search.value.toLowerCase();
  let tasks = todoList.getElementsByTagName("li");
  Array.from(tasks).forEach((li) => {
    let text = li.querySelector("span").textContent.toLowerCase();
    li.style.display = text.includes(filter) ? "" : "none";
  });
});
