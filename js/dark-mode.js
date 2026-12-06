const modusKnop = document.querySelector("#modusKnop");
const html = document.documentElement;

function zetModus(donker) {
  html.classList.toggle("dark", donker);
  if (donker) {
    modusKnop.textContent = "Lichte modus";
  } else {
    modusKnop.textContent = "Donkere modus";
  }
}

const bewaard = localStorage.getItem("modus");

if (bewaard === "donker") {
  zetModus(true);
} else if (bewaard === "licht") {
  zetModus(false);
} else {
  zetModus(window.matchMedia("(prefers-color-scheme: dark)").matches);
}

modusKnop.addEventListener("click", function () {
  const donker = !html.classList.contains("dark");
  zetModus(donker);
  if (donker) {
    localStorage.setItem("modus", "donker");
  } else {
    localStorage.setItem("modus", "licht");
  }
});
