import { useBooking } from "../context/useBooking";
import PageHead from "../components/ui/PageHead";
import DataTable from "../components/ui/DataTable";
import StatusTag from "../components/ui/StatusTag";

export default function History() {
  const { bookings, setBookings } = useBooking();

  const cancel = (id) => {
    if (!confirm("Cancel this booking? The amount will be refunded to your card.")) return;
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: "Cancelled", refund: b.total } : b)));
  };

  const columns = [
    { head: "ID", cell: (b) => b.id },
    { head: "Movie", cell: (b) => b.movie },
    { head: "Date", cell: (b) => b.date },
    { head: "Seats", cell: (b) => b.seats },
    { head: "Total", cell: (b) => `EGP ${b.total}` },
    {
      head: "Status",
      cell: (b) => (
        <>
          <StatusTag status={b.status} />
          {b.refund ? <small className="muted"> Refund EGP {b.refund}</small> : null}
        </>
      ),
    },
    {
      head: "",
      cell: (b) =>
        b.status === "Confirmed" && (
          <button className="btn small danger" onClick={() => cancel(b.id)}>
            Cancel
          </button>
        ),
    },
  ];

  return (
    <section>
      <PageHead title="My bookings" subtitle="Your tickets and past orders." />
      <DataTable columns={columns} rows={bookings} className="table card" />
      {!bookings.length && <p className="muted">No bookings yet.</p>}
    </section>
  );
}
