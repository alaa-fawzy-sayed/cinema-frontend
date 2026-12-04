import { Armchair, Ticket, TrendingUp } from "lucide-react";
import { report } from "../data/mock";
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
];

export default function AdminReports() {
  const { bookings } = useBooking();
  const max = Math.max(...report.perMovie.map(([, value]) => value));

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
