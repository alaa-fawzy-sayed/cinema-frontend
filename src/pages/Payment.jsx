import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Tag } from "lucide-react";
import { useBooking } from "../context/useBooking";
import { MAX_ATTEMPTS } from "../constants";
import { promoCodes } from "../data/mock";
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
  const {
    show,
    seats,
    discount,
    setDiscount,
    setPaid,
    attempts,
    setAttempts,
    current,
    cancelCurrent,
    confirmBooking,
    payments,
    setPayments,
  } = useBooking();
  const [code, setCode] = useState("");
  const [promoMsg, setPromoMsg] = useState("");
  const nav = useNavigate();
  const { values, bind, error, submit } = useForm({ number: "", name: "", exp: "", cvv: "" });
  const total = Math.round(seats.length * show.price * (1 - discount / 100));

  const finish = (status) => {
    setPaid(status);
    nav("/result");
  };
  // Promo code is optional and belongs to Make Payment (use case "extend").
  const applyCode = () => {
    const percent = promoCodes[code.trim().toUpperCase()] || 0;
    setDiscount(percent);
    setPromoMsg(percent ? `Code applied: ${percent}% off` : "Invalid code");
  };
  // Every attempt is saved as a Payment record (ID, booking, amount, method, SUCCESS / FAILED), failed ones too.
  const record = (status, id) => {
    const payment = { id, bookingId: current?.id, amount: total, method: "Card", status, at: new Date().toLocaleString() };
    setPayments((list) => [payment, ...list]);
    return payment;
  };
  const pay = ({ number }) => {
    const paymentId = "PAY-" + (2001 + payments.length);
    // Demo rule: a card ending in 0000 is declined (the real payment gateway decides later).
    if (number.endsWith("0000")) {
      record("Failed", paymentId);
      const used = attempts + 1;
      setAttempts(used);
      if (used < MAX_ATTEMPTS) return finish("failed");
      cancelCurrent({ record: true }); // 3 failed attempts: seats released, booking CANCELLED
      return finish("blocked");
    }
    record("Success", paymentId);
    confirmBooking(paymentId, total); // booking CONFIRMED, one ticket per seat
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
          <div className="promo">
            <Tag size={16} />
            <input
              aria-label="Promo code"
              placeholder="Promo code (optional, try CINEMA10)"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), applyCode())}
            />
            <button type="button" className="btn small" onClick={applyCode}>
              Apply
            </button>
          </div>
          {promoMsg && (
            <p className={discount ? "ok" : "error"} role="status">
              {promoMsg}
            </p>
          )}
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
