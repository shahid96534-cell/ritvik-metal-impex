const values = [
  { icon: "✅", title: "Quality Assured", desc: "Every product meets international quality standards." },
  { icon: "🚀", title: "Fast Delivery", desc: "On-time dispatch with reliable logistics partners." },
  { icon: "🤝", title: "Trusted Partner", desc: "200+ satisfied clients across 50+ countries." },
  { icon: "🔬", title: "Custom Orders", desc: "We manufacture as per your exact specifications." },
];

function About() {
  return (
    <div>
      {/* Header */}
      <section
        className="py-5 text-white text-center"
        style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)" }}
      >
        <div className="container">
          <h1 className="display-5 fw-bold">About Us</h1>
          <p style={{ color: "#b0bec5" }}>15+ years of industrial excellence</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4" style={{ color: "#1a1a2e" }}>Our Story</h2>
              <p className="text-muted">
                Ritvik Metal Impex was established with a simple mission: deliver high-quality industrial metal
                components with reliability and integrity. Since 2009, we have grown into a trusted supplier
                serving industries across India and globally.
              </p>
              <p className="text-muted">
                We specialize in fasteners, forged rings, flanges, washers, nuts, bolts, and custom metal
                parts. Our manufacturing partners are ISO certified, ensuring consistent quality in every batch.
              </p>
              <p className="text-muted">
                Whether you need 100 pieces or 1 million, we scale to meet your requirements with the same
                commitment to quality and timeline.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                {values.map((v) => (
                  <div className="col-6" key={v.title}>
                    <div className="p-4 rounded-3 h-100" style={{ backgroundColor: "#f8f9fa", border: "1px solid #e0e0e0" }}>
                      <div style={{ fontSize: "1.8rem" }}>{v.icon}</div>
                      <h6 className="fw-bold mt-2" style={{ color: "#1a1a2e" }}>{v.title}</h6>
                      <p className="text-muted small mb-0">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-5" style={{ color: "#1a1a2e" }}>Industries We Serve</h2>
          <div className="row g-3">
            {["Oil & Gas", "Construction", "Automotive", "Aerospace", "Shipbuilding", "Power Plants", "Railways", "Heavy Engineering"].map((ind) => (
              <div className="col-md-3 col-6" key={ind}>
                <div
                  className="py-3 px-2 rounded-3 fw-semibold"
                  style={{ backgroundColor: "#1a1a2e", color: "#c8a951", fontSize: "0.9rem" }}
                >
                  {ind}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
