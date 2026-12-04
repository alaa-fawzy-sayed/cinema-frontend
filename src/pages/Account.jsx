import { useState } from "react";
import { useBooking } from "../context/useBooking";
import useForm from "../hooks/useForm";
import { isEmail, isStrongPassword } from "../utils/validators";
import PageHead from "../components/ui/PageHead";
import Field from "../components/ui/Field";
import FormError from "../components/ui/FormError";

// KAN-66 Manage Account: edit profile details and change the password.
export default function Account() {
  const { user, setUser, users, setUsers, bookings, setBookings } = useBooking();
  const [done, setDone] = useState("");
  const profile = useForm({ name: user.name, email: user.email, phone: user.phone || "" });
  const pass = useForm({ current: "", next: "", again: "" });

  const validateProfile = (v) => {
    if (!v.name.trim() || !isEmail(v.email)) return "Enter your name and a valid email";
    const clash = users.some((u) => u.email.toLowerCase() === v.email.trim().toLowerCase() && u.email !== user.email);
    return clash ? "This email is used by another account" : null;
  };
  const saveProfile = (v) => {
    const next = { ...user, name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim() };
    setUsers(users.map((u) => (u.email === user.email ? { ...u, ...next } : u)));
    setBookings(bookings.map((b) => (b.userEmail === user.email ? { ...b, userEmail: next.email } : b)));
    setUser(next);
    setDone("Profile saved");
  };

  const validatePass = (v) => {
    const me = users.find((u) => u.email === user.email);
    if (me?.password !== v.current) return "Current password is wrong";
    if (!isStrongPassword(v.next)) return "New password must be at least 8 characters and include a number";
    if (v.next !== v.again) return "The two new passwords do not match";
    return null;
  };
  const savePass = (v) => {
    setUsers(users.map((u) => (u.email === user.email ? { ...u, password: v.next } : u)));
    pass.setValues({ current: "", next: "", again: "" });
    setDone("Password changed");
  };

  return (
    <section>
      <PageHead title="Manage account" subtitle={`Signed in as ${user.email} (${user.role})`} />
      {done && (
        <p className="ok" role="status">
          {done}
        </p>
      )}
      <div className="two-col account">
        <form
          className="card form nomargin"
          onSubmit={(e) => {
            setDone("");
            profile.submit(validateProfile, saveProfile)(e);
          }}
          noValidate
        >
          <h2>Profile</h2>
          <Field label="Full name" autoComplete="name" {...profile.bind("name")} />
          <Field label="Email" type="email" autoComplete="email" {...profile.bind("email")} />
          <Field label="Phone (for SMS)" inputMode="tel" placeholder="01xxxxxxxxx" {...profile.bind("phone")} />
          <FormError>{profile.error}</FormError>
          <button className="btn">Save profile</button>
        </form>
        <form
          className="card form nomargin"
          onSubmit={(e) => {
            setDone("");
            pass.submit(validatePass, savePass)(e);
          }}
          noValidate
        >
          <h2>Change password</h2>
          <Field label="Current password" type="password" autoComplete="current-password" {...pass.bind("current")} />
          <Field label="New password" type="password" autoComplete="new-password" {...pass.bind("next")} />
          <Field label="Repeat new password" type="password" autoComplete="new-password" {...pass.bind("again")} />
          <FormError>{pass.error}</FormError>
          <button className="btn">Change password</button>
        </form>
      </div>
    </section>
  );
}
