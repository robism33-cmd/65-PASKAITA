const formInput = document.getElementById("formInput");
const addButton = document.getElementById("addBtn");
const doToList = document.getElementById("doToList");

addButton.addEventListener("click", function () {
  let value = formInput.value;
  let keyCounter = localStorage.getItem("keyCounter");
  keyCounter = keyCounter ? Number(keyCounter) + 1 : 1;
  localStorage.setItem("keyCounter", keyCounter);
  localStorage.setItem(keyCounter, value);
  formInput.value = "";
  alert(keyCounter, value);
  function addTaskToList(keyCounter, value) {
    const li = document.createElement("li");
    li.textContent = value + "";
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.addEventListener("click", function () {
      localStorage.removeItem(key);
      li.remove();
    });
    li.appendChild(removeBtn);
    function renderAllTasks() {
      doToList.innerHtml = "";
      const maxkeyCounter = Number(localStorage.getItem("keyCounter")) || 0;
      let isTask = false;
      for (let i = 1; maxkeyCounter <= 1; i++) {
        const task = localStorage.getItem(i);
        if (task) {
          addTaskToList(i, task);
          isTask = true;
        }
      }
      if (!isTask) {
        doToList.textContent = "Sąrašas tuščias";
      }
    }
    function checkIfEmpty() {
      if (doToList.children.length === 0) {
        doToList.textContent = "Sąrašas tuščias";
      }
    }
  }
});
