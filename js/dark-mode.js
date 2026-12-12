const modusKnop = document.querySelector("#modusKnop");
const html = document.documentElement;

let donker = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (localStorage.getItem("modus") === "donker") {
  donker = true;
}
if (localStorage.getItem("modus") === "licht") {
  donker = false;
}

function toonModus() {
  if (donker) {
    html.classList.add("dark");
    modusKnop.textContent = "Lichte modus";
  } else {
    html.classList.remove("dark");
    modusKnop.textContent = "Donkere modus";
  }
}

toonModus();

modusKnop.addEventListener("click", function () {
  donker = !donker;
  toonModus();

  if (donker) {
    localStorage.setItem("modus", "donker");
  } else {
    localStorage.setItem("modus", "licht");
  }
});
