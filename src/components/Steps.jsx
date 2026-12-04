import { Check } from "lucide-react";
const steps = ["Seats", "Summary", "Payment", "Ticket"];
export default function Steps({ current }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s} className={i < current ? "done" : i === current ? "on" : ""}>
          <i>{i < current ? <Check size={14} /> : i + 1}</i>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}
