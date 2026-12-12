import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { money } from "../format";

export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => { api("/orders").then(setOrders).catch((e) => setError(e.message)); }, []);

  if (error) return <p className="error" role="alert">{error}</p>;
  if (!orders) return <p className="muted">Loading your orders…</p>;

  return (
    <>
      <h1>My orders</h1>
      {orders.length === 0 && <p className="muted">You haven't placed an order yet. <Link to="/">Start shopping</Link>.</p>}
      {orders.map((o) => (
        <section key={o.id} className="order">
          <div className="row">
            <strong>Order #{o.id}</strong>
            <span className="muted small">{new Date(o.createdAt).toLocaleString()}</span>
            <span className="tag">{o.status}</span>
          </div>
          <ul>
            {o.items.map((i) => (
              <li key={i.productId} className="row"><span>{i.quantity} × {i.productName}</span><span>{money(i.unitPrice * i.quantity)}</span></li>
            ))}
          </ul>
          <div className="row total"><span>Total</span><strong>{money(o.total)}</strong></div>
        </section>
      ))}
    </>
  );
}
