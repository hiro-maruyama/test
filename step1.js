// import maplibregl from 'maplibre-gl';
// import 'maplibre-gl.css';

const map=new maplibregl.Map({
    container: 'map',
    center: [100.49,13.76],
    zoom: 7,
    style:{
        version: 8,
        sources: {
            osm:{
                type: 'raster',
                tiles: [
                    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                ],
                tileSize: 256,
                maxzoom: 19,
                attribution: '&copy: <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>contributors',
            },
        },
        layers: [
            {
                id: 'osm-layer',
                source: 'osm',
                type: 'raster',
            },
        ],
    },
});
