import useForm from "../../hooks/useForm";
import FormError from "../ui/FormError";

const validate = (v) =>
  !v.title.trim() || !v.genre.trim() || !(+v.duration > 0)
    ? "Title, genre and a duration in minutes are required"
    : null;

// Add a movie, or edit one when `movie` is given (title, genre, duration, description).
export default function MovieForm({ movie, onSave, onCancel }) {
  const empty = { title: "", genre: "", duration: "", description: "" };
  const { bind, submit, error, setValues } = useForm(
    movie ? { title: movie.title, genre: movie.genre, duration: movie.duration, description: movie.description || "" } : empty,
  );
  const save = (v) => {
    onSave({
      ...(movie || { id: Date.now(), rating: 0 }),
      title: v.title.trim(),
      genre: v.genre.trim(),
      duration: +v.duration,
      description: v.description.trim(),
    });
    setValues(empty);
  };
  return (
    <>
      <form className={"addbar" + (movie ? " edit" : "")} onSubmit={submit(validate, save)}>
        <input aria-label="Title" placeholder="Title" {...bind("title")} />
        <input aria-label="Genre" placeholder="Genre" {...bind("genre")} />
        <input aria-label="Duration" type="number" min="1" placeholder="Minutes" {...bind("duration")} />
        <input className="wide" aria-label="Description" placeholder="Description" {...bind("description")} />
        <button className="btn small">{movie ? "Save changes" : "Add movie"}</button>
        {movie && (
          <button type="button" className="btn small ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </form>
      <FormError>{error}</FormError>
    </>
  );
}
