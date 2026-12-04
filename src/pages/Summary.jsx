import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tag } from "lucide-react";
import { promoCodes } from "../data/mock";
import { useBooking } from "../context/useBooking";
import Steps from "../components/Steps";
import Countdown from "../components/Countdown";
import Poster from "../components/Poster";

export default function Summary() {
  const { show, seats, discount, setDiscount, movieOf } = useBooking();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const nav = useNavigate();
  const movie = movieOf(show);
  const subtotal = seats.length * show.price;
  const total = Math.round(subtotal * (1 - discount / 100));

  const applyCode = () => {
    const percent = promoCodes[code.trim().toUpperCase()] || 0;
    setDiscount(percent);
    setMessage(percent ? `Code applied: ${percent}% off` : "Invalid code");
  };

  return (
    <section>
      <Steps current={1} />
      <h1 className="page-title">Booking summary</h1>
      <div className="two-col">
        <div className="card summary-card">
          <div className="mini big">
            <Poster movie={movie} />
            <div>
              <h2>{movie.title}</h2>
              <p className="muted">
                {show.date} · {show.time}
              </p>
              <p className="muted">
                {show.hall} · Seats {seats.join(", ")}
              </p>
            </div>
          </div>
          <div className="promo">
            <Tag size={16} />
            <input
              aria-label="Promo code"
              placeholder="Promo code (try CINEMA10)"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button className="btn small" onClick={applyCode}>
              Apply
            </button>
          </div>
          {message && (
            <p className={discount ? "ok" : "error"} role="status">
              {message}
            </p>
          )}
        </div>
        <aside className="card sidebar">
          <h3>Price details</h3>
          <p className="row">
            <span className="muted">
              {seats.length} x EGP {show.price}
            </span>
            <span>EGP {subtotal}</span>
          </p>
          {discount > 0 && (
            <p className="row ok">
              <span>Discount ({discount}%)</span>
              <span>- EGP {subtotal - total}</span>
            </p>
          )}
          <hr />
          <p className="row total">
            <span>Total</span>
            <span>EGP {total}</span>
          </p>
          <Countdown />
          <button className="btn block" onClick={() => nav("/payment")}>
            Proceed to payment
          </button>
        </aside>
      </div>
    </section>
  );
}
