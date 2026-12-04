import { Link } from "react-router-dom";
import { Clock, Star } from "lucide-react";
import Poster from "./Poster";
export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="card movie">
      <div className="poster-wrap">
        <Poster movie={movie} />
        <span className="badge rating">
          <Star size={12} fill="currentColor" /> {movie.rating}
        </span>
        <div className="hover-cta">Book tickets</div>
      </div>
      <div className="meta">
        <h3>{movie.title}</h3>
        <p>
          <span className="tag-genre">{movie.genre}</span>
          <span className="dot">
            <Clock size={12} /> {movie.duration} min
          </span>
        </p>
      </div>
    </Link>
  );
}
