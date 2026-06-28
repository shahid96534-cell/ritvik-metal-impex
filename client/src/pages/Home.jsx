import { Link } from "react-router-dom";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Products" },
  { value: "200+", label: "Clients Worldwide" },
  { value: "50+", label: "Countries Served" },
];

const highlights = [
  { icon: "🔩", title: "Fasteners & Bolts", desc: "High-strength fasteners for industrial applications" },
  { icon: "⚙️", title: "Forged Components", desc: "Precision forged rings and flanges" },
  { icon: "🔧", title: "Washers & Nuts", desc: "All grades of washers and nuts in stock" },
  { icon: "🏭", title: "Bulk Supply", desc: "Large volume orders accepted with fast delivery" },
];

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container text-white py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span
                className="badge mb-3 px-3 py-2"
                style={{ backgroundColor: "#c8a951", color: "#1a1a2e", fontSize: "0.85rem" }}
              >
                Trusted Since 2009
              </span>
              <h1 className="display-4 fw-bold mb-4" style={{ lineHeight: 1.2 }}>
                Industrial Metal
                <span style={{ color: "#c8a951" }}> Solutions</span>
                <br />You Can Rely On
              </h1>
              <p className="lead mb-4" style={{ color: "#b0bec5", maxWidth: "520px" }}>
                Ritvik Metal Impex — India's trusted supplier of fasteners, forged rings, flanges, washers, and precision metal components.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link
                  to="/products"
                  className="btn btn-lg fw-bold px-4"
                  style={{ backgroundColor: "#c8a951", color: "#1a1a2e" }}
                >
                  View Products
                </Link>
                <Link
                  to="/contact"
                  className="btn btn-lg btn-outline-light px-4"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className="row g-3">
                {stats.map((s) => (
                  <div className="col-6" key={s.label}>
                    <div
                      className="p-4 rounded-3 text-center"
                      style={{ backgroundColor: "rgba(200,169,81,0.1)", border: "1px solid rgba(200,169,81,0.3)" }}
                    >
                      <div className="display-6 fw-bold" style={{ color: "#c8a951" }}>{s.value}</div>
                      <div style={{ color: "#90a4ae", fontSize: "0.85rem" }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <h2 className="text-center fw-bold mb-2" style={{ color: "#1a1a2e" }}>What We Offer</h2>
          <p className="text-center text-muted mb-5">Premium quality metal components for every industrial need</p>
          <div className="row g-4">
            {highlights.map((h) => (
              <div className="col-md-3 col-sm-6" key={h.title}>
                <div className="card h-100 border-0 shadow-sm text-center p-4">
                  <div style={{ fontSize: "2.5rem" }}>{h.icon}</div>
                  <h5 className="fw-bold mt-3" style={{ color: "#1a1a2e" }}>{h.title}</h5>
                  <p className="text-muted small">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-5 text-white text-center"
        style={{ backgroundColor: "#1a1a2e" }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to place an order?</h2>
          <p style={{ color: "#b0bec5" }} className="mb-4">
            Get in touch with our team for bulk pricing and custom specifications.
          </p>
          <Link
            to="/contact"
            className="btn btn-lg px-5 fw-bold"
            style={{ backgroundColor: "#c8a951", color: "#1a1a2e" }}
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
