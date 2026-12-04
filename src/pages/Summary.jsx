import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/useBooking";
import Steps from "../components/Steps";
import Countdown from "../components/Countdown";
import Poster from "../components/Poster";

export default function Summary() {
  const { show, seats, movieOf } = useBooking();
  const nav = useNavigate();
  const movie = movieOf(show);
  const subtotal = seats.length * show.price;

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
        </div>
        <aside className="card sidebar">
          <h3>Price details</h3>
          <p className="row">
            <span className="muted">
              {seats.length} x EGP {show.price}
            </span>
            <span>EGP {subtotal}</span>
          </p>
          <hr />
          <p className="row total">
            <span>Total</span>
            <span>EGP {subtotal}</span>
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
