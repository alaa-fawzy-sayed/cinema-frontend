import { Link, useNavigate } from "react-router-dom";
import { useBooking } from "../context/useBooking";
import useForm from "../hooks/useForm";
import { isEmail, isStrongPassword } from "../utils/validators";
import AuthArt from "../components/AuthArt";
import Field from "../components/ui/Field";
import FormError from "../components/ui/FormError";

export default function Register() {
  const { setUser } = useBooking();
  const nav = useNavigate();
  const { bind, error, submit } = useForm({ name: "", email: "", password: "" });

  const validate = (v) => {
    if (!v.name || !isEmail(v.email)) return "Enter your name and a valid email";
    if (!isStrongPassword(v.password)) return "Password must be at least 8 characters and include a number";
    return null;
  };
  const register = ({ name, email }) => {
    setUser({ name, email, role: "customer" });
    nav("/movies");
  };

  return (
    <div className="auth">
      <AuthArt title="Join CINEMAX" subtitle="Create a free account in 20 seconds." />
      <form className="card form nomargin" onSubmit={submit(validate, register)} noValidate>
        <h2>Create account</h2>
        <Field label="Full name" placeholder="Alaa Fawzy" {...bind("name")} />
        <Field label="Email" placeholder="you@mail.com" {...bind("email")} />
        <Field label="Password" type="password" placeholder="8+ characters with a number" {...bind("password")} />
        <FormError>{error}</FormError>
        <button className="btn">Register</button>
        <p className="muted">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
