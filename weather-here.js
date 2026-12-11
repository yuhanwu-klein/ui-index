// Where the viewer is. Both Weather pages ask for the device location, name the place, and remember it,
// so the next visit starts in the right city. Until the browser answers (or if the viewer says no) they show
// the last known place, or Cupertino on a first visit.
// Here.watch(fn) calls fn({ lat, lon, name, live }) now, and again if the device turns out to be somewhere else.
// live is false while the place is the Cupertino default or a remembered one that hasn't been confirmed.
(function () {
  const HOME = { lat:37.323, lon:-122.032, name:"Cupertino", live:false }, KEY = "wx-here";
  let here; try { here = { ...JSON.parse(localStorage.getItem(KEY)), live:false }; } catch (e) {}
  if (!here || typeof here.lat !== "number") here = HOME;
  const fns = [];
  const near = (a, b) => Math.abs(a.lat - b.lat) < .05 && Math.abs(a.lon - b.lon) < .05;   // about 5 km
  // Reverse geocoding: BigDataCloud's free client-side endpoint, no key. It receives the rounded coordinates only.
  const nameOf = p => fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${p.lat}&longitude=${p.lon}&localityLanguage=en`)
    .then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => j.city || j.locality || j.principalSubdivision || "My Location").catch(() => "My Location");
  function set(p) { here = p; try { localStorage.setItem(KEY, JSON.stringify({ lat:p.lat, lon:p.lon, name:p.name })); } catch (e) {} fns.forEach(f => f(p)); }
  if (navigator.geolocation) navigator.geolocation.getCurrentPosition(pos => {
    const p = { lat:+pos.coords.latitude.toFixed(3), lon:+pos.coords.longitude.toFixed(3), live:true };
    if (near(p, here) && here !== HOME) { here.live = true; return; }      // still where we last were: nothing to reload
    nameOf(p).then(name => set({ ...p, name }));
  }, () => {}, { timeout:15000, maximumAge:30 * 60e3 });
  window.Here = { watch(fn) { fns.push(fn); fn(here); }, HOME };
})();
