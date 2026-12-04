import { Link } from "react-router-dom";
import { Star, Ticket, Percent, QrCode } from "lucide-react";
import { useBooking } from "../context/useBooking";
import Poster from "../components/Poster";
import MovieCard from "../components/MovieCard";
export default function Home() {
  const { movies } = useBooking();
  const hero = movies[0];
  if (!hero) return <p className="muted">No movies yet.</p>;
  return (
    <div className="home">
      <section className="hero" style={{ "--c1": hero.c1 || "#222", "--c2": hero.c2 || "#555" }}>
        <div className="hero-text">
          <span className="eyebrow">NOW SHOWING</span>
          <h1>{hero.title}</h1>
          <p className="tagline">{hero.tagline}</p>
          <p className="meta-line">
            <span className="badge rating">
              <Star size={12} fill="currentColor" /> {hero.rating}
            </span>{" "}
            {hero.genre} · {hero.duration} min · {hero.year}
          </p>
          <p className="desc">{hero.description}</p>
          <div className="cta">
            <Link className="btn" to={`/movies/${hero.id}`}>
              <Ticket size={16} /> Book tickets
            </Link>
            <Link className="btn ghost" to="/movies">
              All movies
            </Link>
          </div>
        </div>
        <div className="hero-poster">
          <Poster movie={hero} />
        </div>
      </section>
      <section className="perks">
        <div>
          <Ticket />
          <b>Pick your seat</b>
          <span>Choose exactly where you sit.</span>
        </div>
        <div>
          <Percent />
          <b>Promo codes</b>
          <span>Try CINEMA10 at checkout.</span>
        </div>
        <div>
          <QrCode />
          <b>QR e-ticket</b>
          <span>Skip the queue, scan and enter.</span>
        </div>
      </section>
      <section>
        <div className="section-head">
          <h2>Now showing</h2>
          <Link to="/movies">See all</Link>
        </div>
        <div className="grid">
          {movies.slice(0, 4).map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>
    </div>
  );
}
