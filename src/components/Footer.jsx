import { Clapperboard } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Clapperboard size={18} /> CINE<b>MAX</b> · University project (Software Engineering)
      </div>
      <small>Demo data only. Prices in EGP.</small>
    </footer>
  );
}
