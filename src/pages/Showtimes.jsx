import { Link, useNavigate, useParams } from "react-router-dom";
import { Calendar, Clock, MapPin, Star } from "lucide-react";
import { useBooking } from "../context/useBooking";
import Poster from "../components/Poster";
export default function Showtimes() {
  const { id } = useParams();
  const { setShow, setSeats, movies, shows, user } = useBooking();
  const movie = movies.find((m) => m.id === Number(id));
  const nav = useNavigate();
  if (!movie)
    return (
      <p>
        Movie not found. <Link to="/movies">Back</Link>
      </p>
    );
  const list = shows.filter((s) => s.movieId === movie.id);
  const dates = [...new Set(list.map((s) => s.date))];
  const pick = (s) => {
    if (!user) return nav("/login", { state: { from: "/movies/" + movie.id } }); // Book Ticket includes Login (use case)
    setShow(s);
    setSeats([]);
    nav("/seats");
  };
  return (
    <section>
      <div className="banner" style={{ "--c1": movie.c1 || "#222", "--c2": movie.c2 || "#555" }}>
        <div className="detail-poster">
          <Poster movie={movie} />
        </div>
        <div className="banner-text">
          <span className="eyebrow">{movie.genre}</span>
          <h1>{movie.title}</h1>
          {movie.tagline && <p className="tagline">{movie.tagline}</p>}
          <p className="meta-line">
            <span className="badge rating">
              <Star size={12} fill="currentColor" /> {movie.rating}
            </span>{" "}
            <Clock size={14} /> {movie.duration} min {movie.year && <>· {movie.year}</>}
          </p>
          {movie.description && <p className="desc">{movie.description}</p>}
        </div>
      </div>
      <h2 className="section-title">Showtimes</h2>
      {!list.length && <p className="muted">No shows scheduled yet.</p>}
      {dates.map((d) => (
        <div key={d} className="daygroup">
          <h3>
            <Calendar size={16} /> {d}
          </h3>
          <div className="showlist">
            {list
              .filter((s) => s.date === d)
              .map((s) => (
                <div key={s.id} className="show card">
                  <div>
                    <b className="time">{s.time}</b>
                    <span className="muted">
                      <MapPin size={12} /> {s.hall}
                    </span>
                  </div>
                  <div className="price">EGP {s.price}</div>
                  <button className="btn small" onClick={() => pick(s)}>
                    Book
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}
