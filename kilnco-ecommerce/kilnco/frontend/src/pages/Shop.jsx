import { useEffect, useState } from "react";
import { api } from "../api";
import { useCart } from "../CartContext";
import { money } from "../format";

export default function Shop() {
  const { add, items } = useCart();
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [data, setData] = useState({ content: [], totalPages: 0 });
  const [error, setError] = useState("");

  useEffect(() => { api("/categories").then(setCategories).catch((e) => setError(e.message)); }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      const params = new URLSearchParams({ q, page, size: 8 });
      if (categoryId) params.set("categoryId", categoryId);
      api("/products?" + params).then((d) => { setData(d); setError(""); }).catch((e) => setError(e.message));
    }, 250);
    return () => clearTimeout(t);
  }, [q, categoryId, page]);

  const inCart = (id) => items.find((i) => i.id === id)?.quantity || 0;

  return (
    <>
      <h1 className="display">Made by hand, packed with care.</h1>
      <div className="toolbar">
        <input type="search" placeholder="Search products" value={q} aria-label="Search products"
               onChange={(e) => { setQ(e.target.value); setPage(0); }} />
        <div className="chips" role="group" aria-label="Filter by category">
          <button className={!categoryId ? "chip on" : "chip"} onClick={() => { setCategoryId(""); setPage(0); }}>All</button>
          {categories.map((c) => (
            <button key={c.id} className={String(c.id) === String(categoryId) ? "chip on" : "chip"}
                    onClick={() => { setCategoryId(c.id); setPage(0); }}>{c.name}</button>
          ))}
        </div>
      </div>

      {error && <p className="error" role="alert">{error}</p>}
      {!error && data.content.length === 0 && <p className="muted">No products match that search. Try a different word or category.</p>}

      <div className="grid">
        {data.content.map((p) => (
          <article key={p.id} className="card">
            <img src={p.imageUrl} alt={p.name} loading="lazy" />
            <div className="card-body">
              <p className="muted small">{p.category.name}</p>
              <h2>{p.name}</h2>
              <p className="small">{p.description}</p>
              <div className="row">
                <strong className="price">{money(p.price)}</strong>
                <button className="btn" disabled={p.stock === 0 || inCart(p.id) >= p.stock} onClick={() => add(p)}>
                  {p.stock === 0 ? "Sold out" : "Add to cart"}
                </button>
              </div>
              {p.stock > 0 && p.stock <= 10 && <p className="small warn">Only {p.stock} left</p>}
            </div>
          </article>
        ))}
      </div>

      {data.totalPages > 1 && (
        <div className="pager">
          <button className="btn ghost" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page + 1} of {data.totalPages}</span>
          <button className="btn ghost" disabled={page + 1 >= data.totalPages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </>
  );
}
