import { useBooking } from "../../context/useBooking";
import useForm from "../../hooks/useForm";
import FormError from "../ui/FormError";

export default function ShowForm() {
  const { movies, shows, setShows, halls } = useBooking();
  const { bind, submit, error } = useForm({ movieId: movies[0]?.id, hall: halls[0], date: "", time: "", price: "" });

  const validate = (v) => {
    if (!v.date || !v.time || !(+v.price > 0)) return "Date, time and a price above 0 are required";
    const taken = shows.some((s) => s.hall === v.hall && s.date === v.date && s.time === v.time);
    return taken ? "This hall already has a show at that date and time" : null;
  };
  const add = (v) =>
    setShows([
      ...shows,
      { id: Date.now(), movieId: +v.movieId, hall: v.hall, date: v.date, time: v.time, price: +v.price },
    ]);

  return (
    <>
      <form className="addbar" onSubmit={submit(validate, add)}>
        <select aria-label="Movie" {...bind("movieId")}>
          {movies.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>
        <select aria-label="Hall" {...bind("hall")}>
          {halls.map((h) => (
            <option key={h}>{h}</option>
          ))}
        </select>
        <input aria-label="Date" placeholder="Date e.g. Mon 7 Dec" {...bind("date")} />
        <input aria-label="Time" type="time" {...bind("time")} />
        <input aria-label="Price" type="number" min="1" placeholder="Price" {...bind("price")} />
        <button className="btn small">Add show</button>
      </form>
      <FormError>{error}</FormError>
    </>
  );
}
