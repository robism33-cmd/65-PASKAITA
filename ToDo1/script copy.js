const todoList = document.getElementById("todoList");
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");

addBtn.addEventListener("click", function () {
  const todoText = todoInput.value;
  let uzduotys = parseInt(localStorage.getItem("Darbų-kiekis")) || 0;
  uzduotys++;
  localStorage.setItem("Darbų-kiekis", uzduotys);
  localStorage.setItem("Uzduotis" + uzduotys, todoText);
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = "X";
  span.style.cursor = "pointer";
  span.style.color = "red";
  span.style.marginLeft = "10px";
  const textNode = document.createTextNode(todoText);
  li.appendChild(textNode);

  span.addEventListener("click", function () {
    localStorage.removeItem("Uzduotis" + uzduotys);
    uzduotys--;
    localStorage.setItem("Darbų-kiekis", uzduotys);
  });
  li.appendChild(span);
  li.textContent = todoText;
  todoList.appendChild(li);
  todoInput.value = "";
});

// atnaujina puslapį, kad būtų matomi pakeitimai

clearBtn.addEventListener("click", function () {
  // localStorage.clear("Viską");
  // Jei norime išvalyti tik tam tikrus įrašus, galime naudoti removeItem metodą su konkrečiais raktais. Pavyzdžiui, jei norime išvalyti tik užduotis, galime naudoti ciklą, kad pašalintume visus įrašus, kurių raktai prasideda "Uzduotis":
  // localStorage.removeItem(Uzduotis, Darbų - kiekis);
  for (
    let i = 1;
    i <= parseInt(localStorage.getItem("Darbų-kiekis")) || 0;
    i++
  ) {
    localStorage.removeItem("Uzduotis" + i);
  }
  localStorage.removeItem("Darbų-kiekis");
  todoList.innerHTML = "";
});
// atnaujina puslapį, kad būtų matomi pakeitimai
window.addEventListener("load", function () {
  const uzduotys = parseInt(localStorage.getItem("Darbų-kiekis")) || 0;
  for (let i = 1; i <= uzduotys; i++) {
    const todoText = localStorage.getItem("Uzduotis" + i);
    if (todoText) {
      const li = document.createElement("li");
      li.textContent = todoText;
      todoList.appendChild(li);
    } else {
      // Jei užduotis neegzistuoja, pašaliname jos raktą iš Local Storage
      localStorage.removeItem("Uzduotis" + i);
    }
  }
});
