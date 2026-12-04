import { useBooking } from "../context/useBooking";
import PageHead from "../components/ui/PageHead";
import DataTable from "../components/ui/DataTable";
import StatusTag from "../components/ui/StatusTag";

export default function History() {
  const { bookings, setBookings, user, releaseTaken, payments, setPayments } = useBooking();
  const mine = bookings.filter((b) => b.userEmail === user.email);

  const cancel = (id) => {
    if (!confirm("Cancel this booking? The amount will be refunded to your card.")) return;
    const b = bookings.find((x) => x.id === id);
    const refundId = "RF-" + b.id.slice(3);
    setBookings(bookings.map((x) => (x.id === id ? { ...x, status: "Cancelled", refund: x.total, refundId } : x)));
    setPayments(payments.map((p) => (p.id === b.paymentId ? { ...p, status: "Refunded" } : p)));
    if (b.showId) releaseTaken(b.showId, b.seatList); // the seats are free again
  };

  const columns = [
    { head: "ID", cell: (b) => b.id },
    { head: "Movie", cell: (b) => b.movie },
    { head: "Date", cell: (b) => b.date },
    { head: "Seats", cell: (b) => b.seats },
    { head: "Ticket / Payment", cell: (b) => `${b.ticketId} / ${b.paymentId}` },
    { head: "Total", cell: (b) => `EGP ${b.total}` },
    {
      head: "Status",
      cell: (b) => (
        <>
          <StatusTag status={b.status} />
          {b.refund ? <small className="muted"> Refunded EGP {b.refund} ({b.refundId})</small> : null}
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
      <DataTable columns={columns} rows={mine} className="table card" />
      {!mine.length && <p className="muted">No bookings yet.</p>}
    </section>
  );
}
