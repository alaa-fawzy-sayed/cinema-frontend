import { seatCols, seatRows, takenSeats } from "../data/mock";

const seatState = (taken, selected) => (taken ? "taken" : selected ? "selected" : "available");

export default function SeatMap({ selected, onToggle }) {
  return (
    <div className="seatmap">
      {seatRows.map((row) => (
        <div key={row} className="seatrow">
          <span className="rowlabel">{row}</span>
          {seatCols.map((col) => {
            const id = row + col;
            const state = seatState(takenSeats.includes(id), selected.includes(id));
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
