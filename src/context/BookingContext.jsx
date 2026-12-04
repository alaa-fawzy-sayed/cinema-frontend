import { useState } from "react";
import { history, movies as seedMovies, shows as seedShows, users as seedUsers, seedHalls, sampleTaken } from "../data/mock";
import { LOCK_SECONDS } from "../constants";
import { BookingContext } from "./useBooking";

const initialTaken = () => Object.fromEntries(seedShows.map((s) => [s.id, sampleTaken(s.id)]));

// All shared state in one place: who is logged in, the booking in progress, and the catalog.
export function BookingProvider({ children }) {
  const [users, setUsers] = useState(seedUsers); // sample accounts, the backend replaces this later
  const [user, setUser] = useState(null); // { name, email, phone, role }
  const [show, setShow] = useState(null);
  const [seats, setSeatsRaw] = useState([]);
  const [lockEnd, setLockEnd] = useState(null); // time (ms) when the 10 minute seat hold ends
  const [discount, setDiscount] = useState(0); // promo percent
  const [paid, setPaid] = useState(null); // "success" | "failed" | "blocked" | null
  const [attempts, setAttempts] = useState(0);
  const [bookings, setBookings] = useState(history);
  const [payments, setPayments] = useState([]); // every payment attempt, failed ones too
  const [lastBooking, setLastBooking] = useState(null);
  const [taken, setTaken] = useState(initialTaken); // showId -> seats already booked
  const [movies, setMovies] = useState(seedMovies); // admin edits are visible to customers too
  const [shows, setShows] = useState(seedShows);
  const [halls, setHalls] = useState(seedHalls); // [{ name, capacity }]

  // The hold starts with the first seat and ends when none are left.
  const setSeats = (list) => {
    setSeatsRaw(list);
    if (!list.length) setLockEnd(null);
    else if (!lockEnd) setLockEnd(Date.now() + LOCK_SECONDS * 1000);
  };
  const movieOf = (s) => movies.find((m) => m.id === s?.movieId);
  const hallOf = (s) => halls.find((h) => h.name === s?.hall);
  const takenFor = (s) => taken[s?.id] || [];
  const resetBooking = () => {
    setShow(null);
    setSeatsRaw([]);
    setLockEnd(null);
    setDiscount(0);
    setPaid(null);
    setAttempts(0);
  };
  const logout = () => {
    setUser(null);
    resetBooking();
  };
  const addTaken = (showId, list) => setTaken((t) => ({ ...t, [showId]: [...(t[showId] || []), ...list] }));
  const releaseTaken = (showId, list) =>
    setTaken((t) => ({ ...t, [showId]: (t[showId] || []).filter((x) => !list.includes(x)) }));
  const addShow = (s) => {
    setShows((list) => [...list, s]);
    setTaken((t) => ({ ...t, [s.id]: sampleTaken(s.id, halls.find((h) => h.name === s.hall)?.capacity) }));
  };

  const value = {
    users,
    setUsers,
    user,
    setUser,
    logout,
    show,
    setShow,
    seats,
    setSeats,
    lockEnd,
    discount,
    setDiscount,
    paid,
    setPaid,
    attempts,
    setAttempts,
    resetBooking,
    bookings,
    setBookings,
    payments,
    setPayments,
    lastBooking,
    setLastBooking,
    takenFor,
    addTaken,
    releaseTaken,
    addShow,
    movies,
    setMovies,
    movieOf,
    hallOf,
    shows,
    setShows,
    halls,
    setHalls,
  };
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
