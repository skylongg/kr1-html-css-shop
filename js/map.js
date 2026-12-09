// Map on the contacts page. The Yandex map is loaded only after a click
// on "Показать карту", so the page opens fast and without third-party cookies.
const mapPlaceholder = document.getElementById('map');
const mapButton = document.getElementById('map-show');

if (mapPlaceholder && mapButton) {
  mapButton.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.className = 'map__frame';
    frame.src = mapPlaceholder.dataset.mapSrc;
    frame.title = 'Яндекс Карта: г. Москва, Новослободская ул., 23';
    frame.allowFullscreen = true;

    // The placeholder is replaced by the map of the same size.
    mapPlaceholder.replaceWith(frame);
  });
}
