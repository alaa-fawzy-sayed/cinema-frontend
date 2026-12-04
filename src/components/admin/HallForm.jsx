import useForm from "../../hooks/useForm";
import FormError from "../ui/FormError";

export default function HallForm({ halls, onAdd }) {
  const { bind, submit, error, setValues } = useForm({ name: "", capacity: "40" });
  const validate = ({ name, capacity }) => {
    if (!name.trim() || halls.some((h) => h.name === name.trim())) return "Enter a new hall name";
    if (!(+capacity >= 8 && +capacity <= 200)) return "Seats must be between 8 and 200";
    return null;
  };
  const add = ({ name, capacity }) => {
    onAdd({ name: name.trim(), capacity: Math.round(+capacity) });
    setValues({ name: "", capacity: "40" });
  };
  return (
    <>
      <form className="addbar" onSubmit={submit(validate, add)}>
        <input aria-label="New hall" placeholder="New hall name" {...bind("name")} />
        <input aria-label="Seats" type="number" min="8" max="200" placeholder="Seats" {...bind("capacity")} />
        <button className="btn small">Add hall</button>
      </form>
      <FormError>{error}</FormError>
    </>
  );
}
