// Where the viewer is. Both Weather pages follow it.
//   1. A remembered place, if there is one, so the page opens in the right city at once.
//   2. Approximate: the city of the viewer's internet connection (BigDataCloud, free, no key). No prompt needed,
//      so the page is right even when location access is refused or the prompt is never answered.
//   3. Precise: the device location, when the browser allows it. Overrides the approximate place.
// Cupertino is the default only if all of these fail.
// Here.watch(fn) calls fn(place) now and whenever the place or its source changes. place = { lat, lon, name, src },
// src "gps" | "ip" | "saved" | "default". Here.ask() asks for the device location again (call it from a tap).
(function () {
  const HOME = { lat:37.323, lon:-122.032, name:"Cupertino", src:"default" }, KEY = "wx-here";
  const GEO = "https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en";
  let here; try { const s = JSON.parse(localStorage.getItem(KEY)); if (typeof s.lat === "number") here = { ...s, src:"saved" }; } catch (e) {}
  here = here || HOME;
  const fns = [], near = (a, b) => Math.abs(a.lat - b.lat) < .05 && Math.abs(a.lon - b.lon) < .05;   // about 5 km
  const nameOf = j => j.city || j.locality || j.principalSubdivision || "My Location";
  function set(p) {
    if (here.src === "gps" && p.src === "ip") return;                // never step back from precise to approximate
    here = near(p, here) && here.name && p.src !== "gps" ? { ...here, src:p.src } : p;
    try { localStorage.setItem(KEY, JSON.stringify({ lat:here.lat, lon:here.lon, name:here.name })); } catch (e) {}
    fns.forEach(f => f(here));
  }
  // approximate, from the connection
  fetch(GEO).then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(j => { if (j.latitude) set({ lat:+j.latitude.toFixed(3), lon:+j.longitude.toFixed(3), name:nameOf(j), src:"ip" }); }).catch(() => {});
  // precise, from the device
  function ask() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
      const p = { lat:+pos.coords.latitude.toFixed(3), lon:+pos.coords.longitude.toFixed(3), src:"gps" };
      if (near(p, here) && here.src !== "default") return set({ ...p, name:here.name });
      fetch(`${GEO}&latitude=${p.lat}&longitude=${p.lon}`).then(r => r.ok ? r.json() : Promise.reject(r.status))
        .then(j => set({ ...p, name:nameOf(j) }), () => set({ ...p, name:"My Location" }));
    }, () => {}, { timeout:15000, maximumAge:30 * 60e3 });
  }
  ask();
  window.Here = { watch(fn) { fns.push(fn); fn(here); }, ask };
})();
