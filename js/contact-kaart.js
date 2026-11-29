const plek = [51.2172, 4.4211];

const kaart = L.map("kaart").setView(plek, 15);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

L.marker(plek)
  .addTo(kaart)
  .bindPopup("Antwerpen-Centraal")
  .openPopup();
