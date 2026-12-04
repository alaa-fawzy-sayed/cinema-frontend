import { useBooking } from "../context/useBooking";
import { useState } from "react";
import AdminTabs from "../components/admin/AdminTabs";
import HallForm from "../components/admin/HallForm";
import ShowForm from "../components/admin/ShowForm";
import DataTable from "../components/ui/DataTable";

export default function AdminShows() {
  const { movies, shows, setShows, halls, setHalls, addShow } = useBooking();
  const [editing, setEditing] = useState(null);

  const setPrice = (id, value) => {
    if (+value > 0) setShows(shows.map((s) => (s.id === id ? { ...s, price: +value } : s)));
  };
  const setCapacity = (name, value) => {
    if (+value >= 8 && +value <= 200) setHalls(halls.map((h) => (h.name === name ? { ...h, capacity: Math.round(+value) } : h)));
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
        <>
          <button className="btn small ghost" onClick={() => setEditing(s)}>
            Edit
          </button>{" "}
          <button className="btn small danger" onClick={() => remove(s.id)}>
            Delete
          </button>
        </>
      ),
    },
  ];

  return (
    <section>
      <AdminTabs />
      <h1 className="page-title">Halls, shows and prices</h1>
      <div className="stats">
        {halls.map((h) => (
          <div key={h.name} className="card stat hall">
            {h.name} ·
            <input
              aria-label={`${h.name} seats`}
              className="hallcap" 
              type="number"
              min="8"
              max="200"
              defaultValue={h.capacity}
              onBlur={(e) => setCapacity(h.name, e.target.value)}
            />
            seats
          </div>
        ))}
      </div>
      <HallForm halls={halls} onAdd={(hall) => setHalls([...halls, hall])} />
      <h3>{editing ? "Edit show" : "Add show"}</h3>
      {editing ? (
        <ShowForm
          key={editing.id}
          show={editing}
          onSave={(s) => {
            setShows(shows.map((x) => (x.id === s.id ? s : x)));
            setEditing(null);
          }}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <ShowForm onSave={addShow} />
      )}
      <DataTable columns={columns} rows={shows} />
    </section>
  );
}
