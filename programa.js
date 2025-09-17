// Crear objeto mapa
var map = L.map('map');

// Configurar vista del mapa - CORREGIDO
map.setView([4.628223013045924, -74.06573227831205], 13);

// Crear capa de teselas
var urlMap = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
var config = {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
};

// CORREGIDO: Usar nombre de variable consistente
var layer = L.tileLayer(urlMap, config);

// Agregar capa al mapa
layer.addTo(map);

// Función para cargar GeoJSON
async function leerGeoJSON(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Error al cargar el archivo');
        }
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        return null;
    }
}

// Cargar el GeoJSON - CORREGIDO: Usar await y async
async function cargarDatos() {
    try {
        const myfile = await leerGeoJSON('poligono.json');
        if (myfile) {
            const geoLayer = L.geoJSON(myfile);
            geoLayer.addTo(map);
            
            // Ajustar vista para mostrar todos los datos
            map.fitBounds(geoLayer.getBounds());
        }
    } catch (error) {
        console.error('Error al cargar datos:', error);
    }
}

// Ejecutar la carga
cargarDatos();