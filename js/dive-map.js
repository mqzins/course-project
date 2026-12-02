if (window.L) {
  const diveSites = [
    { name: "The Grotto", id: "grotto", coordinates: [15.2597, 145.8250083333] },
    { name: "Naftan", id: "naftan", coordinates: [15.0995508, 145.7373035] },
    { name: "Wing Beach", id: "wing-beach", coordinates: [15.2758793, 145.7935239] },
    { name: "Ice Cream", id: "ice-cream", coordinates: [15.1704697, 145.6996471] },
    { name: "Spotlight", id: "spotlight", coordinates: [15.2866754, 145.8180366] },
  ];

  const map = L.map("dive-map", { scrollWheelZoom: false });
  map.attributionControl.setPrefix(
    '<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>',
  );
  L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Esri, Vantor, Earthstar Geographics, and the GIS User Community",
      maxZoom: 19,
    },
  ).addTo(map);

  for (const site of diveSites) {
    const details = document.createElement("a");
    details.href = `find-a-spot.html#${site.id}`;
    details.textContent = site.name;

    L.marker(site.coordinates, { title: site.name, alt: site.name })
      .addTo(map)
      .bindPopup(details);
  }

  map.fitBounds(diveSites.map((site) => site.coordinates), {
    paddingTopLeft: [36, 50],
    paddingBottomRight: [36, 50],
  });

  const mapResizeObserver = new ResizeObserver(() => map.invalidateSize({ pan: false }));
  mapResizeObserver.observe(map.getContainer());
}
