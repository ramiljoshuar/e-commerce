import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Auth({ mode }) {
  const isLogin = mode === "login";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h1>{isLogin ? "Sign in" : "Create your account"}</h1>
      {!isLogin && (
        <label>Name<input required value={form.name} onChange={set("name")} autoComplete="name" /></label>
      )}
      <label>Email<input required type="email" value={form.email} onChange={set("email")} autoComplete="email" /></label>
      <label>Password
        <input required type="password" minLength={isLogin ? undefined : 6} value={form.password} onChange={set("password")}
               autoComplete={isLogin ? "current-password" : "new-password"} />
      </label>
      {!isLogin && <p className="muted small">Use at least 6 characters.</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" type="submit">{isLogin ? "Sign in" : "Create account"}</button>
      <p className="small">
        {isLogin ? <>New here? <Link to="/register">Create an account</Link></> : <>Already registered? <Link to="/login">Sign in</Link></>}
      </p>
    </form>
  );
}
