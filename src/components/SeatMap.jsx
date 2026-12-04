import { SEAT_COLS, rowLetters, seatIds } from "../data/mock";

const seatState = (taken, selected) => (taken ? "taken" : selected ? "selected" : "available");

// capacity decides how many seats the hall has (rows of 8). taken = seats already booked for this show.
export default function SeatMap({ capacity = 40, taken = [], selected, onToggle }) {
  const ids = seatIds(capacity);
  const rows = Array.from({ length: Math.ceil(capacity / SEAT_COLS) }, (_, r) => ({
    row: rowLetters[r],
    seats: ids.slice(r * SEAT_COLS, (r + 1) * SEAT_COLS),
  }));
  return (
    <div className="seatmap">
      {rows.map(({ row, seats }) => (
        <div key={row} className="seatrow">
          <span className="rowlabel">{row}</span>
          {seats.map((id, i) => {
            const col = i + 1;
            const state = seatState(taken.includes(id), selected.includes(id));
            return (
              <button
                key={id}
                disabled={state === "taken"}
                onClick={() => onToggle(id)}
                aria-label={`Seat ${id} ${state}`}
                aria-pressed={state === "selected"}
                className={`seat${state === "available" ? "" : " " + (state === "taken" ? "taken" : "sel")}${col === 4 ? " aisle" : ""}`}
              >
                {col}
              </button>
            );
          })}
          <span className="rowlabel">{row}</span>
        </div>
      ))}
    </div>
  );
}
