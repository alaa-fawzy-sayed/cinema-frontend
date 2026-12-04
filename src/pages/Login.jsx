import { Link, useLocation, useNavigate } from "react-router-dom";
import { useBooking } from "../context/useBooking";
import useForm from "../hooks/useForm";
import { isEmail } from "../utils/validators";
import AuthArt from "../components/AuthArt";
import Field from "../components/ui/Field";
import FormError from "../components/ui/FormError";

export default function Login() {
  const { setUser } = useBooking();
  const nav = useNavigate();
  const from = useLocation().state?.from || "/movies";
  const { bind, error, submit } = useForm({ email: "", password: "" });

  const validate = (v) => (!isEmail(v.email) ? "Enter a valid email" : !v.password ? "Password is required" : null);
  // DEMO ONLY: the real check comes from the backend. Emails starting with "admin" get the admin role.
  const login = ({ email }) => {
    setUser({ name: email.split("@")[0], email, role: email.startsWith("admin") ? "admin" : "customer" });
    nav(from, { replace: true });
  };

  return (
    <div className="auth">
      <AuthArt title="Welcome back" subtitle="Log in to book your next movie night." />
      <form className="card form nomargin" onSubmit={submit(validate, login)} noValidate>
        <h2>Welcome back</h2>
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@mail.com"
          aria-invalid={!!error}
          {...bind("email")}
        />
        <Field label="Password" type="password" autoComplete="current-password" {...bind("password")} />
        <FormError>{error}</FormError>
        <button className="btn">Login</button>
        <p className="muted">
          New here? <Link to="/register">Create account</Link>
        </p>
        <p className="muted small">Demo: use an email starting with "admin" to see the admin pages.</p>
      </form>
    </div>
  );
}
