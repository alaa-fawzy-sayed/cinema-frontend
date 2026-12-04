import { Link, Navigate, useLocation } from "react-router-dom";
import { useBooking } from "../context/useBooking";

// Pages that need a logged-in user.
export function RequireAuth({ children }) {
  const { user } = useBooking();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return children;
}

// Pages for admins only (demo role, the real check must be on the server).
export function RequireAdmin({ children }) {
  const { user } = useBooking();
  if (!user) return <Navigate to="/login" replace state={{ from: "/admin/movies" }} />;
  if (user.role !== "admin")
    return (
      <section className="card center">
        <h2>Access denied</h2>
        <p className="muted">This page is for administrators only.</p>
      </section>
    );
  return children;
}

// Pages that only make sense in the middle of a booking.
const steps = {
  show: { ok: (b) => b.show, message: "Pick a show first." },
  seats: { ok: (b) => b.show && b.seats.length, message: "No booking in progress." },
  payment: { ok: (b) => b.paid, message: "No payment yet." },
  ticket: { ok: (b) => b.show && b.paid === "success", message: "No ticket yet." },
};
export function RequireBooking({ need, children }) {
  const booking = useBooking();
  if (steps[need].ok(booking)) return children;
  return (
    <p>
      {steps[need].message} <Link to="/movies">Movies</Link>
    </p>
  );
}
