const button = document.getElementById("btn");
// document.body - tai nuoroda į <body> elementą HTML dokumente, kuris yra pagrindinis konteineris visam turiniui, kuris matomas vartotojui. Galime naudoti document.body norėdami pasiekti ir manipuliuoti šiuo elementu, pavyzdžiui, keisti jo stilių, pridėti ar pašalinti klases, arba pridėti naujus elementus į jį.
const body = document.body;

button.addEventListener("click", function () {
  const newTheme = body.className === "light" ? "dark" : "light";
  body.className = newTheme;
  localStorage.setItem("mode", newTheme);
});
const theme = localStorage.getItem("mode");

if (theme) {
  body.className = theme;
}
localStorage.setItem("mode", body.className === "light" ? "light" : "dark");
