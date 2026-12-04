import { Armchair, Ticket, TrendingUp } from "lucide-react";
import { useBooking } from "../context/useBooking";
import AdminTabs from "../components/admin/AdminTabs";
import DataTable from "../components/ui/DataTable";

const Stat = ({ icon: Icon, label, value }) => (
  <div className="card stat">
    <Icon size={20} />
    <small>{label}</small>
    <b>{value}</b>
  </div>
);

const columns = [
  { head: "ID", cell: (b) => b.id },
  { head: "Movie", cell: (b) => b.movie },
  { head: "Date", cell: (b) => b.date },
  { head: "Seats", cell: (b) => b.seats },
  { head: "Total", cell: (b) => `EGP ${b.total}` },
  { head: "Status", cell: (b) => b.status },
  { head: "Payment", cell: (b) => b.paymentId },
];

export default function AdminReports() {
  const { bookings, shows, halls, takenFor } = useBooking();
  // Numbers are worked out from the bookings in the app, so they change when a booking is made or cancelled.
  const confirmed = bookings.filter((b) => b.status === "Confirmed");
  const revenue = confirmed.reduce((sum, b) => sum + b.total, 0);
  const capacity = shows.reduce((sum, s) => sum + (halls.find((h) => h.name === s.hall)?.capacity || 0), 0);
  const sold = shows.reduce((sum, s) => sum + takenFor(s).length, 0);
  const occupancy = capacity ? Math.round((sold / capacity) * 100) : 0;
  const perMovie = Object.entries(
    confirmed.reduce((acc, b) => ({ ...acc, [b.movie]: (acc[b.movie] || 0) + b.total }), {}),
  ).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...perMovie.map(([, value]) => value));
  const report = { revenue, bookings: confirmed.length, occupancy, perMovie };

  return (
    <section>
      <AdminTabs />
      <h1 className="page-title">Reports</h1>
      <div className="stats">
        <Stat icon={TrendingUp} label="Revenue" value={`EGP ${report.revenue.toLocaleString()}`} />
        <Stat icon={Ticket} label="Bookings" value={report.bookings} />
        <Stat icon={Armchair} label="Occupancy" value={`${report.occupancy}%`} />
      </div>
      <div className="card">
        <h3>Revenue per movie</h3>
        {report.perMovie.map(([name, value]) => (
          <div key={name} className="barrow">
            <span>{name}</span>
            <div className="barbg">
              <div className="barfill" style={{ width: (value / max) * 100 + "%" }} />
            </div>
            <b>{value.toLocaleString()}</b>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>Booking list</h3>
        <DataTable columns={columns} rows={bookings} />
      </div>
    </section>
  );
}
