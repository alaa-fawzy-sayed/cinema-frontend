import { useBooking } from "../context/useBooking";
import AdminTabs from "../components/admin/AdminTabs";
import HallForm from "../components/admin/HallForm";
import ShowForm from "../components/admin/ShowForm";
import DataTable from "../components/ui/DataTable";

export default function AdminShows() {
  const { movies, shows, setShows, halls, setHalls } = useBooking();

  const setPrice = (id, value) => {
    if (+value > 0) setShows(shows.map((s) => (s.id === id ? { ...s, price: +value } : s)));
  };
  const remove = (id) => confirm("Delete this show?") && setShows(shows.filter((s) => s.id !== id));

  const columns = [
    { head: "Movie", cell: (s) => movies.find((m) => m.id === s.movieId)?.title },
    { head: "Hall", cell: (s) => s.hall },
    { head: "Date", cell: (s) => s.date },
    { head: "Time", cell: (s) => s.time },
    {
      head: "Price (EGP)",
      cell: (s) => (
        <input
          aria-label="Price"
          className="price"
          type="number"
          min="1"
          defaultValue={s.price}
          onBlur={(e) => setPrice(s.id, e.target.value)}
        />
      ),
    },
    {
      head: "",
      cell: (s) => (
        <button className="btn small danger" onClick={() => remove(s.id)}>
          Delete
        </button>
      ),
    },
  ];

  return (
    <section>
      <AdminTabs />
      <h1 className="page-title">Halls, shows and prices</h1>
      <div className="stats">
        {halls.map((h) => (
          <div key={h} className="card stat">
            {h} · 40 seats
          </div>
        ))}
      </div>
      <HallForm halls={halls} onAdd={(name) => setHalls([...halls, name])} />
      <h3>Add show</h3>
      <ShowForm />
      <DataTable columns={columns} rows={shows} />
    </section>
  );
}
