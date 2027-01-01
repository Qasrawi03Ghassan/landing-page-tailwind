let openMenuBtn = document.getElementById("openMenu");
let closeMenuBtn = document.getElementById("CloseMenu");
let menu = document.getElementById("menu");

function showBurgerMenu() {
  openMenuBtn.style.display = "none";
  closeMenuBtn.style.display = "flex";

  menu.style.position = "absolute";
  menu.style.display = "block";
}

function hideBurgerMenu() {
  menu.style.display = "none";
  closeMenuBtn.style.display = "none";
  openMenuBtn.style.display = "flex";
}

openMenuBtn.addEventListener("click", showBurgerMenu);
closeMenuBtn.addEventListener("click", hideBurgerMenu);
