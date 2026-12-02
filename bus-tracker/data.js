// Demo data only — cities, routes, schedules, and the 7-day reliability
// history below are all made up sample numbers for this sample product.

export const CITIES = [
  { name: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
];

// history: 7 entries, oldest first, ending with today.
// delayMinutes: 0 means on time. accident: true is a rare flagged day.
export const BUSES = [
  {
    number: "101",
    from: "Hyderabad",
    to: "Bangalore",
    departure: "09:00",
    arrival: "17:30",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 5, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 15, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
  {
    number: "102",
    from: "Hyderabad",
    to: "Bangalore",
    departure: "21:00",
    arrival: "06:00",
    history: [
      { delayMinutes: 20, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 60, accident: true },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 10, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
  {
    number: "103",
    from: "Bangalore",
    to: "Hyderabad",
    departure: "09:30",
    arrival: "18:00",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 10, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
  {
    number: "104",
    from: "Bangalore",
    to: "Hyderabad",
    departure: "22:00",
    arrival: "07:00",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 30, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 20, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 50, accident: false },
    ],
  },
  {
    number: "201",
    from: "Hyderabad",
    to: "Chennai",
    departure: "08:00",
    arrival: "20:00",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
  {
    number: "202",
    from: "Hyderabad",
    to: "Chennai",
    departure: "20:30",
    arrival: "08:30",
    history: [
      { delayMinutes: 15, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 25, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 40, accident: false },
    ],
  },
  {
    number: "203",
    from: "Chennai",
    to: "Hyderabad",
    departure: "08:30",
    arrival: "20:30",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 10, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
  {
    number: "204",
    from: "Chennai",
    to: "Hyderabad",
    departure: "21:00",
    arrival: "09:00",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 70, accident: true },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
  {
    number: "301",
    from: "Bangalore",
    to: "Chennai",
    departure: "07:00",
    arrival: "13:00",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 5, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 10, accident: false },
    ],
  },
  {
    number: "302",
    from: "Bangalore",
    to: "Chennai",
    departure: "23:00",
    arrival: "05:00",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 40, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 55, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
  {
    number: "303",
    from: "Chennai",
    to: "Bangalore",
    departure: "14:00",
    arrival: "20:00",
    history: [
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
  {
    number: "304",
    from: "Chennai",
    to: "Bangalore",
    departure: "22:30",
    arrival: "04:30",
    history: [
      { delayMinutes: 25, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 30, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
      { delayMinutes: 0, accident: false },
    ],
  },
];

export function citiesExcept(name) {
  return CITIES.filter((c) => c.name !== name);
}

export function findCity(name) {
  return CITIES.find((c) => c.name === name);
}

export function busesForRoute(from, to) {
  return BUSES.filter((b) => b.from === from && b.to === to);
}

export function findBus(number) {
  return BUSES.find((b) => b.number === number);
}
