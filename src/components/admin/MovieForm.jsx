import useForm from "../../hooks/useForm";
import FormError from "../ui/FormError";

const validate = (v) =>
  !v.title.trim() || !v.genre.trim() || !(+v.duration > 0)
    ? "Title, genre and a duration in minutes are required"
    : null;

export default function MovieForm({ onAdd }) {
  const { bind, submit, error, setValues } = useForm({ title: "", genre: "", duration: "" });
  const add = (v) => {
    onAdd({ id: Date.now(), title: v.title.trim(), genre: v.genre.trim(), duration: +v.duration, rating: 0 });
    setValues({ title: "", genre: "", duration: "" });
  };
  return (
    <>
      <form className="addbar" onSubmit={submit(validate, add)}>
        <input aria-label="Title" placeholder="Title" {...bind("title")} />
        <input aria-label="Genre" placeholder="Genre" {...bind("genre")} />
        <input aria-label="Duration" type="number" min="1" placeholder="Minutes" {...bind("duration")} />
        <button className="btn small">Add movie</button>
      </form>
      <FormError>{error}</FormError>
    </>
  );
}
