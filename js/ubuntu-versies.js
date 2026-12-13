const melding = document.querySelector("#apiMelding");
const lijst = document.querySelector("#versies");
const sjabloon = document.querySelector("#versieSjabloon");

async function toonVersies() {
  try {
    const response = await fetch("https://endoflife.date/api/v1/products/ubuntu");
    const data = await response.json();
    const versies = data.result.releases.slice(0, 4);

    if (versies.length === 0) {
      melding.textContent = "Er zijn nu geen gegevens over Ubuntu. Kom later nog eens terug.";
      return;
    }

    for (const versie of versies) {
      const kaartje = sjabloon.content.cloneNode(true);
      const teksten = kaartje.querySelectorAll("p");

      kaartje.querySelector("h3").textContent = versie.label;
      teksten[0].textContent = "Laatste uitgave: " + versie.latest.name;

      if (versie.isEol) {
        teksten[1].textContent = "Krijgt geen updates meer sinds " + versie.eolFrom + ".";
      } else {
        teksten[1].textContent = "Wordt nog ondersteund tot " + versie.eolFrom + ".";
      }

      lijst.append(kaartje);
    }

    melding.textContent = "";
  } catch (fout) {
    melding.textContent = "De gegevens over Ubuntu konden niet geladen worden. Probeer het later opnieuw.";
  }
}

toonVersies();
