# Bus Tracker (demo)

**Live demo:** https://manasagannamaraju.github.io/Gannamaraju/bus-tracker/

Search a route (3 cities, 6 directed routes, 2 buses per route), pick a bus,
and see a live-looking demo of it moving along the route map with a 7-day
reliability history (accidents, delays, how late).

Fully static — no backend, no account/API key needed:

- Map: [Leaflet.js](https://leafletjs.com/) + free [OpenStreetMap](https://www.openstreetmap.org/) tiles.
- Routes, schedules, and the 7-day history are fixed sample data in `data.js` — not real bus operations.
- "Live" movement is a synced animation: every viewer computes the bus's
  position from the current wall-clock time (same formula, same clock), so
  anyone who opens a shared link (`?bus=101`) sees the bus in the same spot
  at the same moment — no server pushing updates needed. Each one-way trip
  takes 90 seconds in the demo, then it travels back, on a continuous loop,
  regardless of the bus's real scheduled time of day.

## Files

- `index.html` / `style.css` — page shell and styling
- `data.js` — cities, buses, schedules, 7-day history (edit this to change the demo data)
- `app.js` — search, routing between the two views, map + animation, reliability scoring

## Reliability score

`100 − (5 × delay days) − (25 × accident days) − (0.3 × total delay minutes)`, clamped to 0–100. Shown alongside the raw counts so the score's inputs are visible.
