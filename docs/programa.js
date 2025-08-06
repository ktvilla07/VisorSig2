const lat = 4.5981;
const lng = -74.0758;

// Crear mapa centrado inicialmente en Plaza de Bolívar
const map = L.map('map').setView([lat, lng], 16);

// Capa base OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
}).addTo(map);

// Cargar archivo GPX sin mostrar marcadores ni etiquetas
new L.GPX('recorrido.gpx', {
  async: true,
  // Aquí quitamos los iconos de inicio y fin
  marker_options: {
    startIconUrl: '',
    endIconUrl: '',
    shadowUrl: ''
  }
})
  .on('loaded', function(e) {
    map.fitBounds(e.target.getBounds());
  })
  .addTo(map);
