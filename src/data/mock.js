// Sample data. Later, KAN-69 (Database Access Layer) APIs replace this file.
export const movies = [
  {
    id: 1,
    title: "Dune: Part Two",
    genre: "Sci-Fi",
    duration: 166,
    rating: 8.6,
    year: "2024",
    tagline: "The war for Arrakis begins.",
    c1: "#7a3b12",
    c2: "#e8a85a",
    motif: "planet",
    description:
      "Paul Atreides unites with the Fremen to take revenge on those who destroyed his family, while facing a choice between the love of his life and the fate of the universe.",
  },
  {
    id: 2,
    title: "The Batman",
    genre: "Action",
    duration: 176,
    rating: 7.8,
    year: "2022",
    tagline: "Unmask the truth.",
    c1: "#0b132b",
    c2: "#3a506b",
    motif: "city",
    description:
      "Batman ventures into Gotham's underworld as a killer leaves a trail of cryptic clues for the world's greatest detective.",
  },
  {
    id: 3,
    title: "Inside Out 2",
    genre: "Animation",
    duration: 96,
    rating: 7.7,
    year: "2024",
    tagline: "Make room for new emotions.",
    c1: "#5b2a86",
    c2: "#f6a6d6",
    motif: "bubbles",
    description: "Riley enters her teenage years and new emotions arrive at Headquarters, shaking everything up.",
  },
  {
    id: 4,
    title: "Oppenheimer",
    genre: "Drama",
    duration: 180,
    rating: 8.4,
    year: "2023",
    tagline: "The world forever changes.",
    c1: "#5c1010",
    c2: "#f08a3c",
    motif: "beam",
    description: "The story of J. Robert Oppenheimer and the creation of the atomic bomb.",
  },
  {
    id: 5,
    title: "Interstellar",
    genre: "Sci-Fi",
    duration: 169,
    rating: 8.7,
    year: "2014",
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    c1: "#06202b",
    c2: "#2e9aa6",
    motif: "planet",
    description: "A team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
  },
  {
    id: 6,
    title: "Spider-Verse",
    genre: "Animation",
    duration: 140,
    rating: 8.5,
    year: "2023",
    tagline: "It's about time.",
    c1: "#7a0f2b",
    c2: "#ff5d8f",
    motif: "bubbles",
    description: "Miles Morales catapults across the Multiverse and meets a team of Spider-People.",
  },
];
export const shows = [
  { id: 101, movieId: 1, hall: "Hall 1", date: "Sat 5 Dec", time: "18:00", price: 120 },
  { id: 102, movieId: 1, hall: "Hall 2", date: "Sat 5 Dec", time: "21:00", price: 150 },
  { id: 103, movieId: 1, hall: "Hall 1", date: "Sun 6 Dec", time: "16:00", price: 100 },
  { id: 104, movieId: 2, hall: "Hall 3", date: "Sat 5 Dec", time: "20:00", price: 130 },
  { id: 105, movieId: 3, hall: "Hall 2", date: "Sat 5 Dec", time: "15:00", price: 90 },
  { id: 106, movieId: 4, hall: "Hall 1", date: "Sun 6 Dec", time: "19:30", price: 130 },
  { id: 107, movieId: 5, hall: "Hall 3", date: "Sun 6 Dec", time: "17:00", price: 110 },
  { id: 108, movieId: 6, hall: "Hall 2", date: "Sun 6 Dec", time: "14:00", price: 90 },
];
// One ticket per seat, each with its own QR value (ERD: Ticket has booking, show, seat and a unique qr_code).
export const tickets = (no, seatList) =>
  seatList.map((seat, i) => ({ id: `TK-${no}-${i + 1}`, seat, qr: `QR-${no}-${i + 1}` }));
export const history = [
  {
    id: "BK-1042",
    tickets: tickets("1042", ["B4", "B5"]),
    paymentId: "PAY-1042",
    showId: null,
    userEmail: "demo@cinemax.com",
    movie: "The Batman",
    date: "Sat 28 Nov, 20:00",
    seats: "B4, B5",
    seatList: ["B4", "B5"],
    total: 260,
    status: "Confirmed",
  },
  {
    id: "BK-1017",
    tickets: [],
    paymentId: "PAY-1017",
    showId: null,
    userEmail: "demo@cinemax.com",
    movie: "Inside Out 2",
    date: "Sun 22 Nov, 15:00",
    seats: "C3",
    seatList: ["C3"],
    total: 90,
    status: "Cancelled",
  },
  ...[
    ["BK-1031", "Dune: Part Two", "Fri 27 Nov, 21:00", ["D3", "D4", "D5"], 450],
    ["BK-1033", "Dune: Part Two", "Sat 28 Nov, 18:00", ["A1", "A2"], 240],
    ["BK-1035", "Oppenheimer", "Sat 28 Nov, 19:30", ["C4", "C5", "C6", "C7"], 520],
    ["BK-1038", "Interstellar", "Sun 29 Nov, 17:00", ["E2", "E3"], 220],
  ].map(([id, movie, date, seatList, total]) => ({
    id,
    tickets: tickets(id.slice(3), seatList),
    paymentId: "PAY-" + id.slice(3),
    showId: null,
    userEmail: "guest@mail.com",
    movie,
    date,
    seats: seatList.join(", "),
    seatList,
    total,
    status: "Confirmed",
  })),
];
export const promoCodes = { CINEMA10: 10, STUDENT20: 20 };
// Demo accounts (sample data only, the real users come from the backend later).
export const users = [
  { name: "Demo Customer", email: "demo@cinemax.com", phone: "", password: "demo12345", role: "customer" },
  { name: "Admin", email: "admin@cinemax.com", phone: "", password: "admin12345", role: "admin" },
];
export const seedHalls = [
  { name: "Hall 1", capacity: 40 },
  { name: "Hall 2", capacity: 40 },
  { name: "Hall 3", capacity: 40 },
];
export const SEAT_COLS = 8;
export const rowLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// All seat ids of a hall: rows of 8, the last row may be shorter.
export const seatIds = (capacity) =>
  Array.from({ length: capacity }, (_, i) => rowLetters[Math.floor(i / SEAT_COLS)] + ((i % SEAT_COLS) + 1));
// Sample "already taken" seats, different for each show (the backend will return the real ones).
export const sampleTaken = (showId, capacity = 40) => {
  const ids = seatIds(capacity);
  let x = showId * 9301 + 49297;
  const out = new Set();
  while (out.size < Math.min(8, ids.length)) {
    x = (x * 9301 + 49297) % 233280;
    out.add(ids[x % ids.length]);
  }
  return [...out];
};
