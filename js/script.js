const jaar = new Date().getFullYear();

for (const plaats of document.querySelectorAll("[data-jaar]")) {
  plaats.textContent = jaar;
}
