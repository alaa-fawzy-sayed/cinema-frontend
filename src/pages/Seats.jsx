import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, MapPin } from "lucide-react";
import { useBooking } from "../context/useBooking";
import { MAX_SEATS } from "../constants";
import Steps from "../components/Steps";
import Countdown from "../components/Countdown";
import Poster from "../components/Poster";
import SeatMap from "../components/SeatMap";

export default function Seats() {
  const { show, seats, setSeats, movieOf, hallOf, takenFor, createBooking, cancelCurrent } = useBooking();
  const nav = useNavigate();
  const movie = movieOf(show);

  // Coming back here releases the seats of an unpaid booking so they can be changed.
  useEffect(() => cancelCurrent({ record: false }), []); // eslint-disable-line

  const toggle = (id) => {
    if (seats.includes(id)) return setSeats(seats.filter((s) => s !== id));
    if (seats.length >= MAX_SEATS) return alert(`You can book up to ${MAX_SEATS} seats at once.`);
    setSeats([...seats, id]);
  };

  return (
    <section>
      <Steps current={0} />
      <div className="two-col">
        <div className="card seatcard">
          <div className="screen">
            <span>SCREEN</span>
          </div>
          <SeatMap capacity={hallOf(show)?.capacity || 40} taken={takenFor(show)} selected={seats} onToggle={toggle} />
          <div className="legend">
            <span>
              <i className="seat" /> Available
            </span>
            <span>
              <i className="seat sel" /> Selected
            </span>
            <span>
              <i className="seat taken" /> Taken
            </span>
          </div>
        </div>
        <aside className="card sidebar">
          <div className="mini">
            <Poster movie={movie} />
            <div>
              <h3>{movie.title}</h3>
              <p className="muted">
                <Calendar size={12} /> {show.date} · {show.time}
              </p>
              <p className="muted">
                <MapPin size={12} /> {show.hall}
              </p>
            </div>
          </div>
          <hr />
          <p className="row">
            <span className="muted">Seats</span>
            <b>{seats.length ? seats.join(", ") : "None selected"}</b>
          </p>
          <p className="row">
            <span className="muted">Price per seat</span>
            <b>EGP {show.price}</b>
          </p>
          <p className="row total">
            <span>Total</span>
            <span>EGP {seats.length * show.price}</span>
          </p>
          <Countdown />
          <button className="btn block" disabled={!seats.length} onClick={() => {
              createBooking(); // locks the seats for 10 minutes
              nav("/summary");
            }}>
            Continue
          </button>
        </aside>
      </div>
    </section>
  );
}
