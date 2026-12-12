import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import { useCart } from "../CartContext";
import { money } from "../format";

export default function Cart() {
  const { items, setQty, remove, clear, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const checkout = async () => {
    if (!user) return navigate("/login");
    setBusy(true);
    setError("");
    try {
      await api("/orders", { method: "POST", body: { items: items.map((i) => ({ productId: i.id, quantity: i.quantity })) } });
      clear();
      navigate("/orders");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (items.length === 0)
    return (
      <>
        <h1>Your cart</h1>
        <p className="muted">Your cart is empty. <Link to="/">Browse the shop</Link> to add something.</p>
      </>
    );

  return (
    <>
      <h1>Your cart</h1>
      <ul className="lines">
        {items.map((i) => (
          <li key={i.id}>
            <img src={i.imageUrl} alt="" />
            <div className="grow">
              <strong>{i.name}</strong>
              <div className="muted small">{money(i.price)} each</div>
            </div>
            <div className="qty">
              <button aria-label={"Decrease " + i.name} onClick={() => setQty(i.id, i.quantity - 1)}>−</button>
              <span>{i.quantity}</span>
              <button aria-label={"Increase " + i.name} onClick={() => setQty(i.id, i.quantity + 1)}>+</button>
            </div>
            <strong className="price">{money(i.price * i.quantity)}</strong>
            <button className="link" onClick={() => remove(i.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="summary">
        <span>Total</span>
        <strong className="price big">{money(total)}</strong>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" disabled={busy} onClick={checkout}>{user ? (busy ? "Placing order…" : "Place order") : "Sign in to place order"}</button>
    </>
  );
}
