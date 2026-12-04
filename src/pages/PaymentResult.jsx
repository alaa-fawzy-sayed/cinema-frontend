import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import { useBooking } from "../context/useBooking";
import { MAX_ATTEMPTS } from "../constants";

export default function PaymentResult() {
  const { paid, attempts, user, lastBooking } = useBooking();
  const ok = paid === "success";
  const blocked = paid === "blocked";
  const title = ok ? "Payment successful" : blocked ? "Payment failed 3 times" : "Payment failed";
  const text = {
    success: `Your seats are confirmed. Ticket ${lastBooking?.ticketId}, payment ${lastBooking?.paymentId}. Confirmation for ${user?.email}${user?.phone ? " and " + user.phone : ""} is prepared. Demo only: no real email or SMS is sent without the backend.`,
    failed: `Your card was declined. ${MAX_ATTEMPTS - attempts} attempt(s) left. Failed attempts are saved.`,
    blocked: "You used all 3 attempts. The booking was cancelled and the seats were released.",
  }[paid];
  const next = ok
    ? { to: "/ticket", label: "View my ticket" }
    : blocked
      ? { to: "/movies", label: "Back to movies" }
      : { to: "/payment", label: "Try again" };

  return (
    <section className="center card result" role="status">
      <div className={"bigicon " + (ok ? "ok" : "error")}>{ok ? <Check size={44} /> : <X size={44} />}</div>
      <h2>{title}</h2>
      <p className="muted">{text}</p>
      <Link className="btn" to={next.to}>
        {next.label}
      </Link>
    </section>
  );
}
