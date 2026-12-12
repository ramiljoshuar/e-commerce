import { useEffect, useState } from "react";
import { api } from "../api";
import { money } from "../format";

const empty = { name: "", description: "", price: "", stock: "", imageUrl: "", categoryId: "" };

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const load = () => api("/products?size=50").then((d) => setProducts(d.content)).catch((e) => setError(e.message));
  useEffect(() => { load(); api("/categories").then(setCategories); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    const body = { ...form, price: Number(form.price), stock: Number(form.stock), categoryId: Number(form.categoryId) };
    try {
      if (editingId) await api("/admin/products/" + editingId, { method: "PUT", body });
      else await api("/admin/products", { method: "POST", body });
      setForm(empty);
      setEditingId(null);
      load();
    } catch (err) { setError(err.message); }
  };

  const edit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, description: p.description || "", price: p.price, stock: p.stock, imageUrl: p.imageUrl || "", categoryId: p.category.id });
  };

  const del = async (p) => {
    if (!window.confirm("Delete " + p.name + "?")) return;
    try { await api("/admin/products/" + p.id, { method: "DELETE" }); load(); } catch (err) { setError(err.message); }
  };

  return (
    <>
      <h1>Manage products</h1>
      <form className="panel wide" onSubmit={submit}>
        <h2>{editingId ? "Edit product" : "Add a product"}</h2>
        <label>Name<input required value={form.name} onChange={set("name")} /></label>
        <label>Description<textarea value={form.description} onChange={set("description")} rows={2} /></label>
        <div className="two">
          <label>Price<input required type="number" min="0.01" step="0.01" value={form.price} onChange={set("price")} /></label>
          <label>Stock<input required type="number" min="0" value={form.stock} onChange={set("stock")} /></label>
        </div>
        <label>Image URL<input value={form.imageUrl} onChange={set("imageUrl")} /></label>
        <label>Category
          <select required value={form.categoryId} onChange={set("categoryId")}>
            <option value="">Choose a category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="row">
          <button className="btn" type="submit">{editingId ? "Save changes" : "Add product"}</button>
          {editingId && <button type="button" className="btn ghost" onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</button>}
        </div>
      </form>

      <table className="table">
        <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td><td>{p.category.name}</td><td>{money(p.price)}</td><td>{p.stock}</td>
              <td className="actions">
                <button className="link" onClick={() => edit(p)}>Edit</button>
                <button className="link danger" onClick={() => del(p)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
