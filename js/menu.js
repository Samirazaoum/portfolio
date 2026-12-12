const knop = document.querySelector("#menuKnop");
const menu = document.querySelector("#menu");

knop.addEventListener("click", function () {
  menu.classList.toggle("hidden");

  if (menu.classList.contains("hidden")) {
    knop.setAttribute("aria-expanded", "false");
  } else {
    knop.setAttribute("aria-expanded", "true");
  }
});
