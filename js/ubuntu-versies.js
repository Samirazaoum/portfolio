const melding = document.querySelector("#apiMelding");
const lijst = document.querySelector("#versies");
const sjabloon = document.querySelector("#versieSjabloon");

fetch("https://endoflife.date/api/v1/products/ubuntu")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("HTTP-fout " + response.status);
    }
    return response.json();
  })
  .then(function (data) {
    const versies = data.result.releases.slice(0, 4);

    if (versies.length === 0) {
      melding.textContent = "Er zijn op dit moment geen Ubuntu-versies gevonden.";
      return;
    }

    for (const versie of versies) {
      const kaartje = sjabloon.content.cloneNode(true);
      kaartje.querySelector('[data-veld="naam"]').textContent = versie.label;
      kaartje.querySelector('[data-veld="uitgave"]').textContent = "Laatste uitgave: " + versie.latest.name;

      let zin = "";
      if (versie.isEol) {
        zin = "Krijgt geen updates meer sinds " + versie.eolFrom + ".";
      } else {
        zin = "Wordt nog ondersteund tot " + versie.eolFrom + ".";
      }
      kaartje.querySelector('[data-veld="steun"]').textContent = zin;

      lijst.append(kaartje);
    }

    melding.textContent = "";
  })
  .catch(function (fout) {
    melding.textContent = "De gegevens over Ubuntu konden niet geladen worden. Probeer het later opnieuw.";
    console.error(fout);
  });
