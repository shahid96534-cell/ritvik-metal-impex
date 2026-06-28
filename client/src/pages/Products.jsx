import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const fallbackProducts = [
  { _id: "1", name: "Hex Bolts", category: "Bolts", description: "High-strength hex bolts in all grades and sizes.", image: null },
  { _id: "2", name: "Hex Nuts", category: "Nuts", description: "Precision machined hex nuts, ISO standard.", image: null },
  { _id: "3", name: "Flat Washers", category: "Washers", description: "Flat washers for load distribution.", image: null },
  { _id: "4", name: "Forged Rings", category: "Forged", description: "Custom forged rings for industrial use.", image: null },
  { _id: "5", name: "Flanges", category: "Flanges", description: "Weld neck, slip-on, and blind flanges.", image: null },
  { _id: "6", name: "Stud Bolts", category: "Bolts", description: "Stud bolts for high-pressure flanged joints.", image: null },
];

const categoryColors = {
  Bolts: "#e3f2fd",
  Nuts: "#f3e5f5",
  Washers: "#e8f5e9",
  Forged: "#fff3e0",
  Flanges: "#fce4ec",
};

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    api.get("/products")
      .then((res) => setProducts(res.data))
      .catch(() => setProducts(fallbackProducts))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filtered = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <div>
      <section className="py-5 text-white text-center" style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)" }}>
        <div className="container">
          <h1 className="display-5 fw-bold">Our Products</h1>
          <p style={{ color: "#b0bec5" }}>Premium quality industrial metal components</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          {/* Category Filter */}
          <div className="d-flex gap-2 flex-wrap mb-5 justify-content-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`btn btn-sm px-4 py-2 fw-semibold rounded-pill ${filter === cat ? "" : "btn-outline-secondary"}`}
                style={filter === cat ? { backgroundColor: "#1a1a2e", color: "#c8a951", border: "1px solid #1a1a2e" } : {}}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border" style={{ color: "#c8a951" }}></div>
            </div>
          ) : (
            <div className="row g-4">
              {filtered.map((product) => (
                <div className="col-md-4 col-sm-6" key={product._id}>
                  <div className="card h-100 border-0 shadow-sm">
                    <div
                      className="card-img-top d-flex align-items-center justify-content-center"
                      style={{
                        height: "180px",
                        backgroundColor: categoryColors[product.category] || "#f5f5f5",
                        fontSize: "3rem",
                      }}
                    >
                      {product.image ? (
                        <img src={`/api/uploads/${product.image}`} alt={product.name} style={{ maxHeight: "160px", objectFit: "contain" }} />
                      ) : (
                        "🔩"
                      )}
                    </div>
                    <div className="card-body">
                      <span className="badge mb-2" style={{ backgroundColor: "#1a1a2e", color: "#c8a951" }}>
                        {product.category}
                      </span>
                      <h5 className="card-title fw-bold">{product.name}</h5>
                      <p className="card-text text-muted small">{product.description}</p>
                      <Link
                        to={`/products/${product._id}`}
                        className="btn btn-sm fw-semibold"
                        style={{ backgroundColor: "#c8a951", color: "#1a1a2e" }}
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Products;
