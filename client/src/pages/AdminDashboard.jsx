import { useEffect, useState } from "react";
import { useAuth } from "../services/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const emptyProduct = { name: "", category: "", description: "", specifications: "" };

function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editId, setEditId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [msg, setMsg] = useState("");

  const fetchProducts = () => api.get("/products").then((r) => setProducts(r.data)).catch(() => {});
  const fetchInquiries = () => api.get("/inquiries").then((r) => setInquiries(r.data)).catch(() => {});

  useEffect(() => { fetchProducts(); fetchInquiries(); }, []);

  const handleLogout = () => { logout(); navigate("/"); };

  const handleSave = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (imageFile) data.append("image", imageFile);
    try {
      if (editId) {
        await api.put(`/products/${editId}`, data);
        setMsg("Product updated!");
      } else {
        await api.post("/products", data);
        setMsg("Product added!");
      }
      setForm(emptyProduct);
      setEditId(null);
      setImageFile(null);
      fetchProducts();
    } catch {
      setMsg("Error saving product.");
    }
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, category: p.category, description: p.description, specifications: p.specifications || "" });
    setEditId(p._id);
    setTab("products");
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm("Delete this inquiry?")) return;
    await api.delete(`/inquiries/${id}`);
    fetchInquiries();
  };

  const tabStyle = (t) => ({
    backgroundColor: tab === t ? "#1a1a2e" : "transparent",
    color: tab === t ? "#c8a951" : "#1a1a2e",
    border: "1px solid #1a1a2e",
    fontWeight: 600,
  });

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ backgroundColor: "#1a1a2e" }} className="py-3 px-4 d-flex justify-content-between align-items-center">
        <h5 className="mb-0 fw-bold" style={{ color: "#c8a951" }}>🛠 Admin Dashboard — Ritvik Metal Impex</h5>
        <button className="btn btn-sm btn-outline-warning" onClick={handleLogout}>Logout</button>
      </div>

      <div className="container py-4">
        {/* Stats */}
        <div className="row g-3 mb-4">
          {[
            { label: "Total Products", value: products.length, icon: "📦" },
            { label: "Total Inquiries", value: inquiries.length, icon: "📩" },
            { label: "New Inquiries", value: inquiries.filter((i) => i.status === "new").length, icon: "🆕" },
          ].map((s) => (
            <div className="col-md-4" key={s.label}>
              <div className="card border-0 shadow-sm p-4">
                <div className="d-flex align-items-center gap-3">
                  <span style={{ fontSize: "2rem" }}>{s.icon}</span>
                  <div>
                    <div className="display-6 fw-bold" style={{ color: "#1a1a2e" }}>{s.value}</div>
                    <div className="text-muted small">{s.label}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="d-flex gap-2 mb-4">
          <button className="btn btn-sm px-4" style={tabStyle("products")} onClick={() => setTab("products")}>Products</button>
          <button className="btn btn-sm px-4" style={tabStyle("inquiries")} onClick={() => setTab("inquiries")}>Inquiries</button>
        </div>

        {msg && (
          <div className="alert alert-info alert-dismissible" role="alert">
            {msg}
            <button type="button" className="btn-close" onClick={() => setMsg("")} />
          </div>
        )}

        {/* Products Tab */}
        {tab === "products" && (
          <div className="row g-4">
            {/* Add/Edit Form */}
            <div className="col-lg-4">
              <div className="card border-0 shadow-sm p-4">
                <h5 className="fw-bold mb-3">{editId ? "Edit Product" : "Add Product"}</h5>
                <form onSubmit={handleSave}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Name *</label>
                    <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Category *</label>
                    <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
                      <option value="">Select category</option>
                      {["Bolts", "Nuts", "Washers", "Forged", "Flanges", "Fasteners"].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Description</label>
                    <textarea className="form-control" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Specifications (JSON)</label>
                    <textarea className="form-control" rows={2} value={form.specifications} onChange={(e) => setForm({ ...form, specifications: e.target.value })} placeholder='{"Grade": "8.8", "Size": "M12"}' />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Product Image</label>
                    <input type="file" className="form-control" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
                  </div>
                  <button type="submit" className="btn fw-bold w-100" style={{ backgroundColor: "#c8a951", color: "#1a1a2e" }}>
                    {editId ? "Update Product" : "Add Product"}
                  </button>
                  {editId && (
                    <button type="button" className="btn btn-outline-secondary w-100 mt-2" onClick={() => { setEditId(null); setForm(emptyProduct); }}>
                      Cancel
                    </button>
                  )}
                </form>
              </div>
            </div>

            {/* Product List */}
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm">
                <div className="table-responsive">
                  <table className="table mb-0">
                    <thead style={{ backgroundColor: "#1a1a2e", color: "#c8a951" }}>
                      <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.length === 0 && (
                        <tr><td colSpan={3} className="text-center text-muted py-4">No products yet. Add one!</td></tr>
                      )}
                      {products.map((p) => (
                        <tr key={p._id}>
                          <td className="fw-semibold">{p.name}</td>
                          <td><span className="badge" style={{ backgroundColor: "#e8f4fd", color: "#1a1a2e" }}>{p.category}</span></td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(p)}>Edit</button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Inquiries Tab */}
        {tab === "inquiries" && (
          <div className="card border-0 shadow-sm">
            <div className="table-responsive">
              <table className="table mb-0">
                <thead style={{ backgroundColor: "#1a1a2e", color: "#c8a951" }}>
                  <tr>
                    <th>Name</th>
                    <th>Company</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Message</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.length === 0 && (
                    <tr><td colSpan={9} className="text-center text-muted py-4">No inquiries yet.</td></tr>
                  )}
                  {inquiries.map((inq) => (
                    <tr key={inq._id}>
                      <td className="fw-semibold">{inq.name}</td>
                      <td>{inq.company || "-"}</td>
                      <td>{inq.phone}</td>
                      <td>{inq.email}</td>
                      <td>{inq.product || "-"}</td>
                      <td>{inq.quantity || "-"}</td>
                      <td style={{ maxWidth: "150px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inq.message}</td>
                      <td style={{ fontSize: "0.8rem" }}>{new Date(inq.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => deleteInquiry(inq._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
