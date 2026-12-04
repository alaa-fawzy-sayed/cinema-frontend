import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { RequireAdmin, RequireAuth, RequireBooking } from "./components/Guards";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Movies from "./pages/Movies";
import Showtimes from "./pages/Showtimes";
import Seats from "./pages/Seats";
import Summary from "./pages/Summary";
import Payment from "./pages/Payment";
import PaymentResult from "./pages/PaymentResult";
import Ticket from "./pages/Ticket";
import History from "./pages/History";
import Account from "./pages/Account";
import AdminMovies from "./pages/AdminMovies";
import AdminShows from "./pages/AdminShows";
import AdminReports from "./pages/AdminReports";

// access: "public" | "customer" (login needed) | "admin". step: booking step the page needs.
const routes = [
  { path: "/", page: Home },
  { path: "/register", page: Register },
  { path: "/login", page: Login },
  { path: "/movies", page: Movies },
  { path: "/movies/:id", page: Showtimes },
  { path: "/seats", page: Seats, access: "customer", step: "show" },
  { path: "/summary", page: Summary, access: "customer", step: "seats" },
  { path: "/payment", page: Payment, access: "customer", step: "seats" },
  { path: "/result", page: PaymentResult, access: "customer", step: "payment" },
  { path: "/ticket", page: Ticket, access: "customer", step: "ticket" },
  { path: "/history", page: History, access: "customer" },
  { path: "/account", page: Account, access: "customer" },
  { path: "/admin/movies", page: AdminMovies, access: "admin" },
  { path: "/admin/shows", page: AdminShows, access: "admin" },
  { path: "/admin/reports", page: AdminReports, access: "admin" },
];

function protect({ page: Page, access, step }) {
  let el = <Page />;
  if (step) el = <RequireBooking need={step}>{el}</RequireBooking>;
  if (access === "customer") el = <RequireAuth>{el}</RequireAuth>;
  if (access === "admin") el = <RequireAdmin>{el}</RequireAdmin>;
  return el;
}

const NotFound = () => (
  <section className="card center">
    <h2>Page not found</h2>
    <a className="btn" href="/movies">
      Back to movies
    </a>
  </section>
);

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {routes.map((r) => (
            <Route key={r.path} path={r.path} element={protect(r)} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
