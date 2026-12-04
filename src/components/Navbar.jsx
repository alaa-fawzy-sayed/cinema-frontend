import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Clapperboard, LogOut, Menu, X } from "lucide-react";
import { useBooking } from "../context/useBooking";
export default function Navbar() {
  const { user, logout } = useBooking();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="navwrap">
        <Link to="/" className="brand">
          <Clapperboard size={24} />{" "}
          <span>
            CINE<b>MAX</b>
          </span>
        </Link>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" className={open ? "open" : ""} onClick={() => setOpen(false)}>
          <NavLink to="/movies">Movies</NavLink>
          {user && <NavLink to="/history">My Bookings</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin/movies">Admin</NavLink>}
          {user ? (
            <>
              <NavLink to="/account" className="user" title="Manage account">
                <i className="avatar">{user.name[0]?.toUpperCase()}</i> {user.name}
              </NavLink>
              <button
                className="btn small ghost"
                onClick={() => {
                  logout();
                  nav("/login");
                }}
              >
                <LogOut size={14} /> Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register" className="btn small">
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
