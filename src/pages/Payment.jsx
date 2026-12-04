import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { useBooking } from "../context/useBooking";
import { MAX_ATTEMPTS } from "../constants";
import useForm from "../hooks/useForm";
import { isCardNumber, isCvv, isFutureExpiry } from "../utils/validators";
import Steps from "../components/Steps";
import Countdown from "../components/Countdown";
import Field from "../components/ui/Field";
import FormError from "../components/ui/FormError";

const validate = (v) => {
  if (!isCardNumber(v.number)) return "Card number must be 16 digits";
  if (!v.name.trim()) return "Enter the name on the card";
  if (!isFutureExpiry(v.exp)) return "Expiry must be MM/YY and not in the past";
  if (!isCvv(v.cvv)) return "CVV must be 3 or 4 digits";
  return null;
};

export default function Payment() {
  const { show, seats, discount, setPaid, attempts, setAttempts, resetBooking, movieOf, bookings, setBookings } =
    useBooking();
  const nav = useNavigate();
  const { values, bind, error, submit } = useForm({ number: "", name: "", exp: "", cvv: "" });
  const total = Math.round(seats.length * show.price * (1 - discount / 100));

  const finish = (status) => {
    setPaid(status);
    nav("/result");
  };
  const pay = ({ number }) => {
    // Demo rule: a card ending in 0000 is declined (the real payment gateway decides later).
    if (number.endsWith("0000")) {
      const used = attempts + 1;
      setAttempts(used);
      if (used < MAX_ATTEMPTS) return finish("failed");
      resetBooking(); // 3 failed attempts: booking cancelled, seats released
      return finish("blocked");
    }
    const booking = {
      id: "BK-" + (1043 + bookings.length),
      movie: movieOf(show).title,
      date: `${show.date}, ${show.time}`,
      seats: seats.join(", "),
      total,
      status: "Confirmed",
    };
    setBookings([booking, ...bookings]);
    finish("success");
  };

  const cardNumber = (
    values.number
      .replace(/\D/g, "")
      .padEnd(16, "•")
      .match(/.{1,4}/g) || []
  ).join(" ");
  return (
    <section>
      <Steps current={2} />
      <div className="two-col pay">
        <form className="card form nomargin" onSubmit={submit(validate, pay)} noValidate>
          <h2>Payment details</h2>
          <p className="muted">
            Attempt {attempts + 1} of {MAX_ATTEMPTS} · <Countdown />
          </p>
          <Field
            label="Card number"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="4242 4242 4242 4242"
            {...bind("number")}
          />
          <Field label="Name on card" autoComplete="cc-name" placeholder="As printed on the card" {...bind("name")} />
          <div className="two">
            <Field label="Expiry" autoComplete="cc-exp" placeholder="MM/YY" {...bind("exp")} />
            <Field label="CVV" inputMode="numeric" autoComplete="cc-csc" placeholder="123" {...bind("cvv")} />
          </div>
          <FormError>{error}</FormError>
          <button className="btn block">
            <Lock size={15} /> Pay EGP {total}
          </button>
          <p className="muted small center">Card details are never stored.</p>
        </form>
        <div className="cardprev" aria-hidden="true">
          <div className="chip-icon" />
          <div className="num">{cardNumber}</div>
          <div className="row">
            <span>{values.name || "CARDHOLDER"}</span>
            <span>{values.exp || "MM/YY"}</span>
          </div>
          <div className="amount">EGP {total}</div>
        </div>
      </div>
    </section>
  );
}
