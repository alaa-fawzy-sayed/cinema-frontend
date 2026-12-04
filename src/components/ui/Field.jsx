// Label + input. Any extra props (type, placeholder, value, onChange...) go to the input.
export default function Field({ label, ...input }) {
  return (
    <label>
      {label}
      <input {...input} />
    </label>
  );
}
