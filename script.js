// Evolv3 Maps - stabilized base map
if (!window.mapboxgl) {
  console.error('Mapbox GL JS failed to load.');
} else {
  mapboxgl.accessToken = 'pk.eyJ1IjoiZXZvbHZlMSIsImEiOiJjbW0wemducmswNDlnMnFxNHY3a2g4NTc1In0.9eNSC-0ow5tfCymvfXsXZA';

  const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/satellite-streets-v12',
    center: [-97.5, 30.3],
    zoom: 9
  });

  window.map = map;
  map.addControl(new mapboxgl.NavigationControl());
  new mapboxgl.Marker().setLngLat([-97.7431, 30.2672]).addTo(map);

  map.on('load', () => {
    console.log('Map loaded');
  });
}
