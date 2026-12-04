import { useBooking } from "../context/useBooking";
import AdminTabs from "../components/admin/AdminTabs";
import MovieForm from "../components/admin/MovieForm";
import DataTable from "../components/ui/DataTable";

export default function AdminMovies() {
  const { movies, setMovies, shows, setShows } = useBooking();

  const edit = (movie) => {
    const title = prompt("Movie title", movie.title);
    if (title === null || !title.trim()) return;
    const duration = prompt("Duration (minutes)", movie.duration);
    if (!(+duration > 0)) return;
    setMovies(movies.map((m) => (m.id === movie.id ? { ...m, title: title.trim(), duration: +duration } : m)));
  };
  const remove = (movie) => {
    if (!confirm(`Delete "${movie.title}" and its shows?`)) return;
    setMovies(movies.filter((m) => m.id !== movie.id));
    setShows(shows.filter((s) => s.movieId !== movie.id));
  };

  const columns = [
    { head: "Title", cell: (m) => m.title },
    { head: "Genre", cell: (m) => m.genre },
    { head: "Duration", cell: (m) => `${m.duration} min` },
    {
      head: "",
      cell: (m) => (
        <>
          <button className="btn small ghost" onClick={() => edit(m)}>
            Edit
          </button>{" "}
          <button className="btn small danger" onClick={() => remove(m)}>
            Delete
          </button>
        </>
      ),
    },
  ];

  return (
    <section>
      <AdminTabs />
      <h1 className="page-title">Manage movies</h1>
      <MovieForm onAdd={(movie) => setMovies([...movies, movie])} />
      <DataTable columns={columns} rows={movies} />
    </section>
  );
}
