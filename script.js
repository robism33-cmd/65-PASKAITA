const formInput = document.getElementById("formInput");
const addButton = document.getElementById("addBtn");
const doToList = document.getElementById("doToList");

renderAllTasks();

addButton.addEventListener("click", function () {
  const value = formInput.value.trim();
  if (!value) return;

  let keyCounter = localStorage.getItem("keyCounter");
  keyCounter = keyCounter ? Number(keyCounter) + 1 : 1;

  localStorage.setItem("keyCounter", keyCounter);
  localStorage.setItem(String(keyCounter), value);

  // jei buvo tekstas "Sąrašas tuščias" – išvalom
  if (doToList.textContent === "Sąrašas tuščias") {
    doToList.innerHTML = "";
  }

  addTaskToList(keyCounter, value);
  formInput.value = "";
});

function addTaskToList(key, text) {
  const li = document.createElement("li");
  li.textContent = text + " ";

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "X";

  removeBtn.addEventListener("click", function () {
    localStorage.removeItem(String(key));
    li.remove();

    checkIfEmpty();
  });

  li.appendChild(removeBtn);
  doToList.appendChild(li);
}

function renderAllTasks() {
  doToList.innerHTML = "";

  const max = Number(localStorage.getItem("keyCounter")) || 0;
  let hasTasks = false;

  for (let i = 1; i <= max; i++) {
    const task = localStorage.getItem(String(i));
    if (task) {
      addTaskToList(i, task);
      hasTasks = true;
    }
  }

  if (!hasTasks) {
    doToList.textContent = "Sąrašas tuščias";
  }
}

function checkIfEmpty() {
  if (doToList.children.length === 0) {
    doToList.textContent = "Sąrašas tuščias";
  }
}
