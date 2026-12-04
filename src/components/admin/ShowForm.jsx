import useForm from "../../hooks/useForm";
import { useBooking } from "../../context/useBooking";
import FormError from "../ui/FormError";

// Add a show, or edit one when `show` is given.
export default function ShowForm({ show, onSave, onCancel }) {
  const { movies, shows, halls } = useBooking();
  const empty = { movieId: movies[0]?.id, hall: halls[0]?.name, date: "", time: "", price: "" };
  const { bind, submit, error, setValues } = useForm(show ? { ...show } : empty);

  const validate = (v) => {
    if (!v.date || !v.time || !(+v.price > 0)) return "Date, time and a price above 0 are required";
    const clash = shows.some((s) => s.id !== show?.id && s.hall === v.hall && s.date === v.date && s.time === v.time);
    return clash ? "This hall already has a show at that date and time" : null;
  };
  const save = (v) => {
    onSave({ ...(show || { id: Date.now() }), movieId: +v.movieId, hall: v.hall, date: v.date, time: v.time, price: +v.price });
    if (!show) setValues(empty);
  };

  return (
    <>
      <form className={"addbar" + (show ? " edit" : "")} onSubmit={submit(validate, save)}>
        <select aria-label="Movie" {...bind("movieId")}>
          {movies.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>
        <select aria-label="Hall" {...bind("hall")}>
          {halls.map((h) => (
            <option key={h.name}>{h.name}</option>
          ))}
        </select>
        <input aria-label="Date" placeholder="Date e.g. Mon 7 Dec" {...bind("date")} />
        <input aria-label="Time" type="time" {...bind("time")} />
        <input aria-label="Price" type="number" min="1" placeholder="Price" {...bind("price")} />
        <button className="btn small">{show ? "Save show" : "Add show"}</button>
        {show && (
          <button type="button" className="btn small ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </form>
      <FormError>{error}</FormError>
    </>
  );
}
