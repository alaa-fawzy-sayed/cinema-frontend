import { useState } from "react";

// Form state + one error message.
//   const { values, bind, error, submit } = useForm({ email: "" });
//   <input {...bind("email")} />
//   <form onSubmit={submit(validate, onValid)}>   validate(values) returns an error text or null
export default function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [error, setError] = useState("");
  const bind = (name) => ({
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });
  const submit = (validate, onValid) => (e) => {
    e.preventDefault();
    const problem = validate(values);
    setError(problem || "");
    if (!problem) onValid(values);
  };
  return { values, setValues, bind, error, setError, submit };
}
