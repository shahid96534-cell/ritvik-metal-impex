import { useEffect, useState } from "react";
import api from "../services/api";

const placeholderItems = [
  { label: "Hex Bolts", emoji: "🔩" },
  { label: "Flat Washers", emoji: "⭕" },
  { label: "Forged Rings", emoji: "🔘" },
  { label: "Flanges", emoji: "⚙️" },
  { label: "Stud Bolts", emoji: "🔧" },
  { label: "Hex Nuts", emoji: "🔲" },
];

function Gallery() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => {
      const withImages = res.data.filter((p) => p.image);
      setProducts(withImages);
    }).catch(() => {});
  }, []);

  return (
    <div>
      <section className="py-5 text-white text-center" style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)" }}>
        <div className="container">
          <h1 className="display-5 fw-bold">Product Gallery</h1>
          <p style={{ color: "#b0bec5" }}>A showcase of our industrial metal components</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-3">
            {products.length > 0
              ? products.map((p) => (
                  <div className="col-md-4 col-sm-6" key={p._id}>
                    <div className="rounded-3 overflow-hidden shadow-sm" style={{ height: "220px", backgroundColor: "#f5f5f5" }}>
                      <img
                        src={`/api/uploads/${p.image}`}
                        alt={p.name}
                        className="w-100 h-100"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <p className="text-center mt-2 fw-semibold" style={{ color: "#1a1a2e" }}>{p.name}</p>
                  </div>
                ))
              : placeholderItems.map((item) => (
                  <div className="col-md-4 col-sm-6" key={item.label}>
                    <div
                      className="rounded-3 d-flex flex-column align-items-center justify-content-center shadow-sm"
                      style={{ height: "220px", backgroundColor: "#f0f2f5", fontSize: "3.5rem" }}
                    >
                      {item.emoji}
                      <p className="mt-2 fw-semibold mb-0" style={{ fontSize: "1rem", color: "#1a1a2e" }}>{item.label}</p>
                    </div>
                  </div>
                ))}
          </div>
          {products.length === 0 && (
            <p className="text-center text-muted mt-4">
              Upload product images from the Admin panel to display them here.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Gallery;
