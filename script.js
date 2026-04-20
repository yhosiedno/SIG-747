
const mapa = L.map("mapa").setView([-16.4897, -68.1193], 13); 
 
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { 
  maxZoom: 19, 
  attribution: "&copy; OpenStreetMap contributors" 
}).addTo(mapa); 
 
const info = document.getElementById("info"); 
 
mapa.on("click", function(e) { 
  const lat = e.latlng.lat; 
  const lng = e.latlng.lng; 
 
  L.marker([lat, lng]) 
    .addTo(mapa) 
    .bindPopup(`Latitud: ${lat.toFixed(6)}<br>Longitud: ${lng.toFixed(6)}`) 
    .openPopup(); 
});



const lista = document.getElementById("lista");
let coordenadas = [];


mapa.on("click", function(e) {
  const lat = e.latlng.lat;
  const lng = e.latlng.lng;

  coordenadas.push({ lat, lng });

  const item = document.createElement("li");
  item.textContent = `Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`;
  lista.appendChild(item);
});



function guardar() {
  if (coordenadas.length === 0) {
    alert("No hay datos");
    return;
  }

  fetch("/guardar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(coordenadas)
  })
  .then(res => res.json())
  .then(data => alert(data.mensaje));
}



function generarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text("Reporte de Coordenadas", 20, 20);

  let y = 30;

  const items = document.querySelectorAll("#lista li");

  if (items.length === 0) {
    alert("No hay datos");
    return;
  }

  items.forEach((item, i) => {
    doc.text(`${i + 1}. ${item.textContent}`, 20, y);
    y += 10;
  });

  doc.save("coordenadas.pdf");
}