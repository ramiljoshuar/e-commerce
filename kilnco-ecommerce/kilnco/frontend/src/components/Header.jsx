import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { useCart } from "../CartContext";

export default function Header() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  return (
    <header className="header">
      <Link to="/" className="brand">Kiln &amp; Co.</Link>
      <nav>
        <NavLink to="/">Shop</NavLink>
        {user && <NavLink to="/orders">My orders</NavLink>}
        {user?.role === "ADMIN" && <NavLink to="/admin">Manage products</NavLink>}
        <NavLink to="/cart">Cart{count > 0 && <span className="badge">{count}</span>}</NavLink>
        {user ? (
          <button className="link" onClick={() => { logout(); navigate("/"); }}>Sign out ({user.name})</button>
        ) : (
          <NavLink to="/login">Sign in</NavLink>
        )}
      </nav>
    </header>
  );
}
