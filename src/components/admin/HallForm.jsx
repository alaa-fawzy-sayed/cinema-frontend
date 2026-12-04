import useForm from "../../hooks/useForm";

export default function HallForm({ halls, onAdd }) {
  const { bind, submit, setValues } = useForm({ name: "" });
  const validate = ({ name }) => (!name.trim() || halls.includes(name.trim()) ? "invalid" : null);
  const add = ({ name }) => {
    onAdd(name.trim());
    setValues({ name: "" });
  };
  return (
    <form className="addbar" onSubmit={submit(validate, add)}>
      <input aria-label="New hall" placeholder="New hall name" {...bind("name")} />
      <button className="btn small">Add hall</button>
    </form>
  );
}
