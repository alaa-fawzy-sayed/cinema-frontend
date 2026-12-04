import { Check, Clapperboard } from "lucide-react";

const perks = ["Pick your exact seat", "Pay securely, get a QR e-ticket", "Cancel and get a refund"];

// Left panel of the login / register screens.
export default function AuthArt({ title, subtitle }) {
  return (
    <aside className="auth-art">
      <Clapperboard size={40} />
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <ul>
        {perks.map((p) => (
          <li key={p}>
            <Check size={14} /> {p}
          </li>
        ))}
      </ul>
    </aside>
  );
}
