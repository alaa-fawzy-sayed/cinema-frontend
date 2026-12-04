import { useState } from "react";
import { Search } from "lucide-react";
import { useBooking } from "../context/useBooking";
import PageHead from "../components/ui/PageHead";
import MovieCard from "../components/MovieCard";
export default function Movies() {
  const { movies } = useBooking();
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("All");
  const genres = ["All", ...new Set(movies.map((m) => m.genre))];
  const list = movies.filter(
    (m) => (genre === "All" || m.genre === genre) && m.title.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <section>
      <PageHead title="Now Showing" subtitle="Pick a movie and book your seats in a minute." />
      <div className="toolbar">
        <div className="search">
          <Search size={16} />
          <input
            aria-label="Search movies"
            placeholder="Search movies..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="chips">
          {genres.map((g) => (
            <button key={g} className={"chip" + (g === genre ? " on" : "")} onClick={() => setGenre(g)}>
              {g}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {list.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
      {!list.length && <p className="muted center">No movies match your search.</p>}
    </section>
  );
}
