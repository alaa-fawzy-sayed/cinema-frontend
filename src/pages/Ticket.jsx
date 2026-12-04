import { Mail, Printer } from "lucide-react";
import { useBooking } from "../context/useBooking";
import Steps from "../components/Steps";
import Poster from "../components/Poster";
import QrCode from "../components/QrCode";

export default function Ticket() {
  const { show, seats, user, movieOf, lastBooking } = useBooking();
  const movie = movieOf(show);
  const details = [
    ["Date", show.date],
    ["Time", show.time],
    ["Hall", show.hall],
    ["Seats", seats.join(", ")],
    ["Payment", lastBooking?.paymentId],
  ];

  return (
    <section>
      <Steps current={3} />
      <div className="ticket">
        <div className="t-poster">
          <Poster movie={movie} />
        </div>
        <div className="t-main">
          <p className="eyebrow">E-TICKET · {lastBooking?.ticketId} · {lastBooking?.id}</p>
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
          <QrCode value={[lastBooking?.ticketId, lastBooking?.id, movie.title, show.date, show.time, seats.join("+")].join("|")} />
          <small>Scan at entrance</small>
        </div>
      </div>
      <p className="muted center">
        <Mail size={14} /> A copy was sent to {user?.email}{user?.phone ? ` and ${user.phone}` : ""} (demo: nothing is really sent).
      </p>
      <p className="center">
        <button className="btn ghost small" onClick={() => window.print()}>
          <Printer size={14} /> Print ticket
        </button>
      </p>
    </section>
  );
}
