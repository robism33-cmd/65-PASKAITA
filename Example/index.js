// Local Storage
// /Local-storage tai naršyklės saugykla leidžianti išsaugoti duomenis pas vartoroja naršyklėje
// duomenys išlieka ir uždarius naršyklę.
// Saugo tik string tipo reikšmes
// Turi 5 MB limitą.
// Duomenys saugomi pagal domena.
// taisyklės:
// Nesaugomia jautrių duomenų (Slaptažodžių, vardų, el.pašto adresų ir t.t.)
// Naudojama:
// - Prisijungimo informacijos saugojimui (pvz. token)
// - Vartotojo nustatymų saugojimui (pvz. tema, kalba ir t.t.)
// - Laikiniems duomenims saugojimui (pvz. prekių krepšelio turinys)

// getItem(key) - grąžina reikšmę pagal raktą
// setItem(key, value) - išsaugo reikšmę pagal raktą
// removeItem(key) - pašalina reikšmę pagal raktą
// clear() - išvalo visus duomenis
// length - grąžina saugomų elementų skaičių
// key(index) - grąžina raktą pagal indeksą
// jei key neegzistuoja, getItem grąžina null, o setItem sukuria naują įrašą
// Local Storage saugo tik string tipo duomenis, todėl jei norime saugoti kitus duomenų tipus, turime juos konvertuoti į string ir atgal į originalų tipą naudojant JSON.stringify() ir JSON.parse() metodus.
const vardas = localStorage.getItem("Vardas");
console.log(vardas); // Output: John
const span = document.getElementById("name");
span.textContent = vardas;

// setItem(key, value) - išsaugo reikšmę pagal raktą
// Išsaugo duomenis į Local Storage reikšmė privalo būti string tipo, jei norime saugoti kitus duomenų tipus, turime juos konvertuoti į string naudojant JSON.stringify() metodą.
// localStorage.setItem("Pavardė", "Mickevičius");
const nameInput = document.getElementById("surnameInput");
const addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click", function () {
  const pavarde = nameInput.value;
  localStorage.setItem(pavarde, pavarde);
  span.textContent = `${pavarde} ${pavarde}`;
  location.reload();
});

// atnaujina puslapį, kad būtų matomi pakeitimai
const clearBtn = document.getElementById("clearBtn");
clearBtn.addEventListener("click", function () {
  localStorage.removeItem(pavarde);
  localStorage.removeItem("vardas");
  span.textContent = "";
});
const humanObject = {
  name: "John",
  age: 30,
};
// JSON.stringify() metodas konvertuoja JavaScript objektą į JSON stringą, kurį galima saugoti Local Storage.
localStorage.setItem("duomenys", JSON.stringify(humanObject));
const humanString = localStorage.getItem("duomenys");
// JSON.parse() metodas konvertuoja JSON stringą atgal į JavaScript objektą.
const human = JSON.parse(humanString);
console.log(human); // Output: { name: "John", age: 30 }
