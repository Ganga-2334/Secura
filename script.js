var map = L.map('map').setView([9.85, 76.97], 10);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

var routes = [
    {
        name: "Thodupuzha - Munnar",
        coords: [[9.90,76.72],[10.00,77.05],[10.08,77.06]],
        crime: 20,
        traffic: 30,
        cctv: 80,
        streetlight: 120
    },
    {
        name: "Thodupuzha - Adimali",
        coords: [[9.90,76.72],[9.98,76.96],[10.02,77.12]],
        crime: 60,
        traffic: 70,
        cctv: 40,
        streetlight: 60
    },
    {
        name: "Thodupuzha - Kumily",
        coords: [[9.90,76.72],[9.65,77.17],[9.60,77.16]],
        crime: 15,
        traffic: 20,
        cctv: 110,
        streetlight: 150
    }
];

function calculateScore(route) {
    return (route.cctv * 3 + route.streetlight * 2)
           - (route.crime * 4 + route.traffic * 2);
}

function clearMap() {
    map.eachLayer(function(layer){
        if(layer instanceof L.Polyline){
            map.removeLayer(layer);
        }
    });
}

function showSafestRoutes() {
    clearMap();

    routes.forEach(route => {
        let score = calculateScore(route);
        if(score > 200) {
            L.polyline(route.coords, {color: "green", weight: 6})
            .addTo(map)
            .bindPopup("Safest Route: " + route.name + "<br>Score: " + score);
        }
    });
}

function showUnsafeRoutes() {
    clearMap();

    routes.forEach(route => {
        let score = calculateScore(route);
        if(score < 100) {
            L.polyline(route.coords, {color: "red", weight: 6})
            .addTo(map)
            .bindPopup("Unsafe Route: " + route.name + "<br>Score: " + score);
        }
    });
}