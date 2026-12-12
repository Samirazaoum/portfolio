const melding = document.querySelector("#melding");
const lijst = document.querySelector("#projecten");
const sjabloon = document.querySelector("#projectSjabloon");

async function toonProjecten() {
  try {
    const response = await fetch("json/projecten.json");
    const data = await response.json();

    if (data.projecten.length === 0) {
      melding.textContent = "Er staan nog geen projecten online. Kom later nog eens terug.";
      return;
    }

    for (const project of data.projecten) {
      const kaartje = sjabloon.content.cloneNode(true);

      const afbeelding = kaartje.querySelector("img");
      afbeelding.src = project.afbeelding;
      afbeelding.alt = project.alt;
      afbeelding.width = project.breedte;
      afbeelding.height = project.hoogte;

      const link = kaartje.querySelector("a");
      link.href = project.link;
      link.textContent = project.titel;

      kaartje.querySelector("p").textContent = project.samenvatting;

      lijst.append(kaartje);
    }

    melding.textContent = "";
  } catch (fout) {
    melding.textContent = "Mijn projecten konden niet geladen worden. Probeer het later opnieuw.";
  }
}

toonProjecten();
