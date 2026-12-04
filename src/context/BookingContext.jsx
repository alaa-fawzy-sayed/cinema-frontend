import { useState } from "react";
import { history, movies as seedMovies, shows as seedShows } from "../data/mock";
import { LOCK_SECONDS } from "../constants";
import { BookingContext } from "./useBooking";

// All shared state in one place: who is logged in, the booking in progress, and the catalog.
export function BookingProvider({ children }) {
  const [user, setUser] = useState(null); // { name, email, role }
  const [show, setShow] = useState(null);
  const [seats, setSeatsRaw] = useState([]);
  const [lockEnd, setLockEnd] = useState(null); // time (ms) when the 10 minute seat hold ends
  const [discount, setDiscount] = useState(0); // promo percent
  const [paid, setPaid] = useState(null); // "success" | "failed" | "blocked" | null
  const [attempts, setAttempts] = useState(0);
  const [bookings, setBookings] = useState(history);
  const [movies, setMovies] = useState(seedMovies); // admin edits are visible to customers too
  const [shows, setShows] = useState(seedShows);
  const [halls, setHalls] = useState(["Hall 1", "Hall 2", "Hall 3"]);

  // The hold starts with the first seat and ends when none are left.
  const setSeats = (list) => {
    setSeatsRaw(list);
    if (!list.length) setLockEnd(null);
    else if (!lockEnd) setLockEnd(Date.now() + LOCK_SECONDS * 1000);
  };
  const movieOf = (s) => movies.find((m) => m.id === s?.movieId);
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

  const value = {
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
    movies,
    setMovies,
    movieOf,
    shows,
    setShows,
    halls,
    setHalls,
  };
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
