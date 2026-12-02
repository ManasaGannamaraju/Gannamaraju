import { CITIES, citiesExcept, findCity, busesForRoute, findBus } from "./data.js";

const LOOP_SECONDS = 90; // full one-way trip, then it travels back — a continuous demo loop

const fromSelect = document.getElementById("from-select");
const toSelect = document.getElementById("to-select");
const searchForm = document.getElementById("search-form");
const searchError = document.getElementById("search-error");
const results = document.getElementById("results");

const searchView = document.getElementById("search-view");
const detailView = document.getElementById("detail-view");
const detailHeader = document.getElementById("detail-header");
const backLink = document.getElementById("back-link");
const shareUrlInput = document.getElementById("share-url");
const copyBtn = document.getElementById("copy-btn");
const reliabilityEl = document.getElementById("reliability");

let map = null;
let marker = null;
let animTimer = null;

function populateCitySelects() {
  for (const select of [fromSelect, toSelect]) {
    select.innerHTML = CITIES.map((c) => `<option value="${c.name}">${c.name}</option>`).join("");
  }
  toSelect.value = citiesExcept(fromSelect.value)[0].name;
}

function parseTimeToMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function formatDuration(departure, arrival) {
  const start = parseTimeToMinutes(departure);
  const end = parseTimeToMinutes(arrival);
  const total = (end - start + 1440) % 1440;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function to12h(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

function renderResults(from, to) {
  const buses = busesForRoute(from, to);
  if (buses.length === 0) {
    results.innerHTML = `<p class="hint">No buses found on this route.</p>`;
    return;
  }
  const rows = buses
    .map(
      (b) => `
      <tr>
        <td><button class="bus-link" data-bus="${b.number}">${b.number}</button></td>
        <td>${to12h(b.departure)}</td>
        <td>${to12h(b.arrival)}</td>
        <td>${formatDuration(b.departure, b.arrival)}</td>
      </tr>`
    )
    .join("");
  results.innerHTML = `
    <table class="bus-table">
      <thead>
        <tr><th>Bus</th><th>Departs</th><th>Arrives</th><th>Duration</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
  results.querySelectorAll(".bus-link").forEach((btn) => {
    btn.addEventListener("click", () => goToBus(btn.dataset.bus));
  });
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const from = fromSelect.value;
  const to = toSelect.value;
  if (from === to) {
    searchError.textContent = "Please choose two different cities.";
    results.innerHTML = "";
    return;
  }
  searchError.textContent = "";
  renderResults(from, to);
});

fromSelect.addEventListener("change", () => {
  if (toSelect.value === fromSelect.value) {
    toSelect.value = citiesExcept(fromSelect.value)[0].name;
  }
});

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function buildPath(from, to, steps = 40) {
  const dLat = to.lat - from.lat;
  const dLng = to.lng - from.lng;
  const distance = Math.sqrt(dLat * dLat + dLng * dLng);
  const bulge = distance * 0.12;
  // perpendicular unit vector to the from->to line, used to bow the path outward
  const len = Math.sqrt(dLat * dLat + dLng * dLng) || 1;
  const perpLat = -dLng / len;
  const perpLng = dLat / len;

  const path = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const baseLat = lerp(from.lat, to.lat, t);
    const baseLng = lerp(from.lng, to.lng, t);
    const offset = Math.sin(t * Math.PI) * bulge;
    path.push([baseLat + perpLat * offset, baseLng + perpLng * offset]);
  }
  return path;
}

function positionAlongPath(path, t) {
  const segments = path.length - 1;
  const pos = t * segments;
  const i = Math.min(Math.floor(pos), segments - 1);
  const frac = pos - i;
  const [lat1, lng1] = path[i];
  const [lat2, lng2] = path[i + 1];
  return [lerp(lat1, lat2, frac), lerp(lng1, lng2, frac)];
}

function startAnimation(path) {
  if (animTimer) clearInterval(animTimer);
  const busIcon = L.divIcon({
    html: "🚌",
    className: "bus-emoji-icon",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
  marker = L.marker(positionAlongPath(path, 0), { icon: busIcon }).addTo(map);

  function tick() {
    const nowSeconds = Date.now() / 1000;
    const raw = (nowSeconds % LOOP_SECONDS) / LOOP_SECONDS; // 0..1, synced across all viewers
    const t = raw < 0.5 ? raw * 2 : (1 - raw) * 2; // ping-pong forward/back
    marker.setLatLng(positionAlongPath(path, t));
  }
  tick();
  animTimer = setInterval(tick, 200);
}

function stopAnimation() {
  if (animTimer) {
    clearInterval(animTimer);
    animTimer = null;
  }
  if (map) {
    map.remove();
    map = null;
    marker = null;
  }
}

function dayStatus(entry) {
  if (entry.accident) return { label: "Accident reported", cls: "status-bad" };
  if (entry.delayMinutes > 0) return { label: `Delayed ${entry.delayMinutes} min`, cls: "status-warn" };
  return { label: "On time", cls: "status-ok" };
}

function computeReliability(bus) {
  const delays = bus.history.filter((d) => d.delayMinutes > 0);
  const accidents = bus.history.filter((d) => d.accident);
  const totalDelayMinutes = delays.reduce((sum, d) => sum + d.delayMinutes, 0);
  const avgDelay = delays.length ? Math.round(totalDelayMinutes / delays.length) : 0;
  const score = Math.max(
    0,
    Math.round(100 - delays.length * 5 - accidents.length * 25 - totalDelayMinutes * 0.3)
  );
  return {
    score,
    delayCount: delays.length,
    accidentCount: accidents.length,
    avgDelay,
  };
}

function renderReliability(bus) {
  const stats = computeReliability(bus);
  const today = new Date();
  const rows = bus.history
    .map((entry, idx) => {
      const daysAgo = bus.history.length - 1 - idx;
      const date = new Date(today);
      date.setDate(date.getDate() - daysAgo);
      const label = daysAgo === 0 ? "Today" : date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
      const status = dayStatus(entry);
      return `<tr><td>${label}</td><td class="${status.cls}">${status.label}</td></tr>`;
    })
    .join("");

  reliabilityEl.innerHTML = `
    <div class="score-row">
      <div class="score-tile"><div class="value">${stats.score}%</div><div class="label">Reliability score</div></div>
      <div class="score-tile"><div class="value">${stats.accidentCount}</div><div class="label">Accidents (7d)</div></div>
      <div class="score-tile"><div class="value">${stats.delayCount}</div><div class="label">Delays (7d)</div></div>
      <div class="score-tile"><div class="value">${stats.avgDelay}m</div><div class="label">Avg delay when late</div></div>
    </div>
    <table class="history-table">
      <thead><tr><th>Date</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function showDetail(bus) {
  searchView.hidden = true;
  detailView.hidden = false;

  detailHeader.innerHTML = `
    <h2>Bus ${bus.number}</h2>
    <p class="route-line">${bus.from} &rarr; ${bus.to} &middot; Departs ${to12h(bus.departure)} &middot; Arrives ${to12h(bus.arrival)} &middot; ${formatDuration(bus.departure, bus.arrival)}</p>`;

  const shareUrl = `${location.origin}${location.pathname}?bus=${bus.number}`;
  shareUrlInput.value = shareUrl;

  renderReliability(bus);

  const fromCoord = findCity(bus.from);
  const toCoord = findCity(bus.to);
  const path = buildPath(fromCoord, toCoord);

  if (map) stopAnimation();
  map = L.map("map");
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);
  const polyline = L.polyline(path, { color: "#8a3324", weight: 3 }).addTo(map);
  L.marker([fromCoord.lat, fromCoord.lng]).addTo(map).bindPopup(bus.from);
  L.marker([toCoord.lat, toCoord.lng]).addTo(map).bindPopup(bus.to);
  map.fitBounds(polyline.getBounds(), { padding: [30, 30] });

  startAnimation(path);
}

function goToBus(number) {
  history.pushState(null, "", `?bus=${number}`);
  const bus = findBus(number);
  if (bus) showDetail(bus);
}

backLink.addEventListener("click", (e) => {
  e.preventDefault();
  history.pushState(null, "", location.pathname);
  stopAnimation();
  detailView.hidden = true;
  searchView.hidden = false;
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shareUrlInput.value);
    copyBtn.textContent = "Copied!";
  } catch {
    shareUrlInput.select();
    document.execCommand("copy");
    copyBtn.textContent = "Copied!";
  }
  setTimeout(() => (copyBtn.textContent = "Copy link"), 1500);
});

window.addEventListener("popstate", () => {
  const busNumber = new URLSearchParams(location.search).get("bus");
  const bus = busNumber ? findBus(busNumber) : null;
  if (bus) {
    showDetail(bus);
  } else {
    stopAnimation();
    detailView.hidden = true;
    searchView.hidden = false;
  }
});

// Init
populateCitySelects();
const initialBusNumber = new URLSearchParams(location.search).get("bus");
const initialBus = initialBusNumber ? findBus(initialBusNumber) : null;
if (initialBus) {
  showDetail(initialBus);
} else {
  renderResults(fromSelect.value, toSelect.value);
}
