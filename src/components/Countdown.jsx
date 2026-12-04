import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Timer } from "lucide-react";
import { useBooking } from "../context/useBooking";
// Shows the 10 minute seat hold. When it reaches 0 the seats are released.
export default function Countdown() {
  const { lockEnd, cancelCurrent } = useBooking();
  const nav = useNavigate();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = lockEnd ? Math.max(0, Math.floor((lockEnd - now) / 1000)) : null;
  useEffect(() => {
    if (left === 0) {
      cancelCurrent({ record: true }); // booking CANCELLED, seats released, back to seat selection
      alert("Your 10 minute seat hold expired. Seats were released.");
      nav("/seats");
    }
  }, [left]); // eslint-disable-line
  if (left === null) return null;
  const mm = String(Math.floor(left / 60)).padStart(2, "0"),
    ss = String(left % 60).padStart(2, "0");
  return (
    <span className={"timer" + (left < 60 ? " low" : "")} role="timer">
      <Timer size={14} /> Seats held: {mm}:{ss}
    </span>
  );
}
