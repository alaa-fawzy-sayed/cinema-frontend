import { useEffect, useRef, useState } from "react";
import { history, tickets as makeTickets, movies as seedMovies, shows as seedShows, users as seedUsers, seedHalls, sampleTaken } from "../data/mock";
import { LOCK_SECONDS } from "../constants";
import { BookingContext } from "./useBooking";

const initialTaken = () => Object.fromEntries(seedShows.map((s) => [s.id, sampleTaken(s.id)]));

// All shared state in one place: who is logged in, the booking in progress, and the catalog.
export function BookingProvider({ children }) {
  const [users, setUsers] = useState(seedUsers); // sample accounts, the backend replaces this later
  const [user, setUser] = useState(null); // { name, email, phone, role }
  const [show, setShow] = useState(null);
  const [seats, setSeatsRaw] = useState([]);
  const [current, setCurrent] = useState(null); // the booking created when the seats were locked
  const currentRef = useRef(null);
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

  const setSeats = (list) => setSeatsRaw(list);
  const movieOf = (s) => movies.find((m) => m.id === s?.movieId);
  const hallOf = (s) => halls.find((h) => h.name === s?.hall);
  const takenFor = (s) => taken[s?.id] || [];
  const resetBooking = () => {
    cancelCurrent({ record: false });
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
  // Diagram createBooking(): check the seats, lock them for 10 minutes, create the booking (before payment).
  const createBooking = () => {
    const no = Math.max(1000, ...bookings.map((b) => +b.id.slice(3))) + 1;
    const draft = {
      id: "BK-" + no,
      no,
      showId: show.id,
      seatList: seats,
      movie: movieOf(show).title,
      date: `${show.date}, ${show.time}`,
      hall: show.hall,
      seats: seats.join(", "),
      userEmail: user.email,
      subtotal: seats.length * show.price,
    };
    currentRef.current = draft;
    setCurrent(draft);
    addTaken(show.id, seats);
    setLockEnd(Date.now() + LOCK_SECONDS * 1000);
  };
  // Release the locked seats. record: save the booking as CANCELLED (lock expired or 3 failed payments).
  const cancelCurrent = ({ record }) => {
    const d = currentRef.current;
    if (!d) return;
    currentRef.current = null;
    setCurrent(null);
    releaseTaken(d.showId, d.seatList);
    setLockEnd(null);
    setDiscount(0);
    setAttempts(0);
    setPaid(null);
    if (!record) return;
    const { no, subtotal, ...fields } = d; // eslint-disable-line
    setBookings((list) => [{ ...fields, total: subtotal, paymentId: null, tickets: [], status: "Cancelled" }, ...list]);
    setSeatsRaw([]);
  };
  // Payment SUCCESS: booking CONFIRMED, one ticket (with its own QR) per seat. The seats stay taken.
  const confirmBooking = (paymentId, total) => {
    const d = currentRef.current;
    const { no, subtotal, ...fields } = d; // eslint-disable-line
    const booking = { ...fields, total, paymentId, tickets: makeTickets(no, d.seatList), status: "Confirmed" };
    setBookings((list) => [booking, ...list]);
    setLastBooking(booking);
    currentRef.current = null;
    setCurrent(null);
    setLockEnd(null);
    return booking;
  };
  // Safety net: if the customer leaves the booking pages, the lock still ends after 10 minutes.
  useEffect(() => {
    if (!lockEnd) return;
    const t = setTimeout(() => cancelCurrent({ record: true }), Math.max(0, lockEnd - Date.now()) + 2000);
    return () => clearTimeout(t);
  }, [lockEnd]); // eslint-disable-line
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
    current,
    createBooking,
    cancelCurrent,
    confirmBooking,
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
