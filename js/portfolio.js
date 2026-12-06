const melding = document.querySelector("#melding");
const lijst = document.querySelector("#projecten");
const sjabloon = document.querySelector("#projectSjabloon");

fetch("json/projecten.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("HTTP-fout " + response.status);
    }
    return response.json();
  })
  .then(function (data) {
    if (data.projecten.length === 0) {
      melding.textContent = "Er staan nog geen projecten online. Kom later nog eens terug.";
      return;
    }

    for (const project of data.projecten) {
      const kaartje = sjabloon.content.cloneNode(true);
      const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
      const link = kaartje.querySelector('[data-veld="link"]');

      afbeelding.src = project.afbeelding;
      afbeelding.alt = project.alt;
      afbeelding.width = project.breedte;
      afbeelding.height = project.hoogte;
      link.href = project.link;
      link.textContent = project.titel;
      kaartje.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;
      lijst.append(kaartje);
    }

    melding.textContent = "";
  })
  .catch(function (fout) {
    melding.textContent = "Mijn projecten konden niet geladen worden. Probeer het later opnieuw.";
    console.error(fout);
  });
