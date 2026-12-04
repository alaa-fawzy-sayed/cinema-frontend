import { Mail, Printer } from "lucide-react";
import { useBooking } from "../context/useBooking";
import Steps from "../components/Steps";
import Poster from "../components/Poster";
import QrCode from "../components/QrCode";

export default function Ticket() {
  const { show, seats, user, movieOf, bookings } = useBooking();
  const movie = movieOf(show);
  const details = [
    ["Date", show.date],
    ["Time", show.time],
    ["Hall", show.hall],
    ["Seats", seats.join(", ")],
  ];

  return (
    <section>
      <Steps current={3} />
      <div className="ticket">
        <div className="t-poster">
          <Poster movie={movie} />
        </div>
        <div className="t-main">
          <p className="eyebrow">E-TICKET · {bookings[0]?.id}</p>
          <h2>{movie.title}</h2>
          <div className="t-grid">
            {details.map(([label, value]) => (
              <div key={label}>
                <small>{label}</small>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <p className="muted">{user?.name}</p>
        </div>
        <div className="t-qr">
          <QrCode seed={movie.id + seats.length} />
          <small>Scan at entrance</small>
        </div>
      </div>
      <p className="muted center">
        <Mail size={14} /> A copy was sent to {user?.email} by email and SMS.
      </p>
      <p className="center">
        <button className="btn ghost small" onClick={() => window.print()}>
          <Printer size={14} /> Print ticket
        </button>
      </p>
    </section>
  );
}
