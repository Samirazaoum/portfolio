const knop = document.querySelector("#menuKnop");
const menu = document.querySelector("#menu");
const submenuOuder = document.querySelector("#submenuOuder");
const submenuLink = document.querySelector("#submenuLink");
const submenu = document.querySelector("#submenu");

function openSubmenu() {
  submenu.classList.remove("md:hidden");
  submenuLink.setAttribute("aria-expanded", "true");
}

function sluitSubmenu() {
  submenu.classList.add("md:hidden");
  submenuLink.setAttribute("aria-expanded", "false");
}

knop.addEventListener("click", function () {
  menu.classList.toggle("hidden");
  const open = !menu.classList.contains("hidden");
  knop.setAttribute("aria-expanded", open);
});

submenuOuder.addEventListener("mouseenter", openSubmenu);
submenuOuder.addEventListener("mouseleave", sluitSubmenu);
submenuOuder.addEventListener("focusin", openSubmenu);

submenuOuder.addEventListener("focusout", function (e) {
  if (!submenuOuder.contains(e.relatedTarget)) {
    sluitSubmenu();
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") {
    return;
  }

  if (submenuOuder.contains(document.activeElement)) {
    submenuLink.focus();
    sluitSubmenu();
  } else if (!menu.classList.contains("hidden") && window.innerWidth < 768) {
    menu.classList.add("hidden");
    knop.setAttribute("aria-expanded", "false");
    knop.focus();
  }
});
