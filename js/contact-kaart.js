const plek = [51.2172, 4.4211];

const kaart = L.map("kaart").setView(plek, 15);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

const mijnIcoon = L.icon({
  iconUrl: "assets/images/logo-marker.svg",
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  popupAnchor: [0, -22]
});

L.marker(plek, {
  icon: mijnIcoon,
  alt: "Logo SA aan Antwerpen-Centraal",
  title: "Antwerpen-Centraal"
})
  .addTo(kaart)
  .bindPopup("Antwerpen-Centraal")
  .openPopup();
