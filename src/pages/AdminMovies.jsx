import { useBooking } from "../context/useBooking";
import { useState } from "react";
import AdminTabs from "../components/admin/AdminTabs";
import MovieForm from "../components/admin/MovieForm";
import DataTable from "../components/ui/DataTable";

export default function AdminMovies() {
  const { movies, setMovies, shows, setShows } = useBooking();

  const [editing, setEditing] = useState(null);
  const saveEdit = (movie) => {
    setMovies(movies.map((m) => (m.id === movie.id ? movie : m)));
    setEditing(null);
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
          <button className="btn small ghost" onClick={() => setEditing(m)}>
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
      {editing ? (
        <MovieForm key={editing.id} movie={editing} onSave={saveEdit} onCancel={() => setEditing(null)} />
      ) : (
        <MovieForm onSave={(movie) => setMovies([...movies, movie])} />
      )}
      <DataTable columns={columns} rows={movies} />
    </section>
  );
}
