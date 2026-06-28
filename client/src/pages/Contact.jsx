import { useState } from "react";
import api from "../services/api";

const productOptions = ["Bolts", "Nuts", "Washers", "Forged Rings", "Flanges", "Fasteners", "Other"];

function Contact() {
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", product: "", quantity: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/inquiries", form);
      setStatus("success");
      setForm({ name: "", company: "", phone: "", email: "", product: "", quantity: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="py-5 text-white text-center" style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)" }}>
        <div className="container">
          <h1 className="display-5 fw-bold">Contact Us</h1>
          <p style={{ color: "#b0bec5" }}>Send us your inquiry and we'll respond within 24 hours</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Contact Info */}
            <div className="col-lg-4">
              <h4 className="fw-bold mb-4" style={{ color: "#1a1a2e" }}>Get In Touch</h4>
              {[
                { icon: "📧", label: "Email", value: "info@ritvikmetalimpex.com" },
                { icon: "📞", label: "Phone", value: "+91 98765 43210" },
                { icon: "📍", label: "Address", value: "Mumbai, Maharashtra, India" },
                { icon: "🕒", label: "Hours", value: "Mon–Sat: 9AM – 6PM" },
              ].map((item) => (
                <div key={item.label} className="d-flex gap-3 mb-4">
                  <span style={{ fontSize: "1.5rem" }}>{item.icon}</span>
                  <div>
                    <div className="fw-semibold" style={{ color: "#1a1a2e" }}>{item.label}</div>
                    <div className="text-muted small">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm p-4 rounded-4">
                <h4 className="fw-bold mb-4" style={{ color: "#1a1a2e" }}>Send an Inquiry</h4>
                {status === "success" && (
                  <div className="alert alert-success">✅ Your inquiry has been submitted! We'll contact you soon.</div>
                )}
                {status === "error" && (
                  <div className="alert alert-danger">❌ Something went wrong. Please try again.</div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Name *</label>
                      <input className="form-control" name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Company</label>
                      <input className="form-control" name="company" value={form.company} onChange={handleChange} placeholder="Company name" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Phone *</label>
                      <input className="form-control" name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email *</label>
                      <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Product Required</label>
                      <select className="form-select" name="product" value={form.product} onChange={handleChange}>
                        <option value="">Select product</option>
                        {productOptions.map((p) => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Quantity</label>
                      <input className="form-control" name="quantity" value={form.quantity} onChange={handleChange} placeholder="e.g. 500 pcs" />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Message</label>
                      <textarea className="form-control" name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Describe your requirement..." />
                    </div>
                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn fw-bold px-5"
                        style={{ backgroundColor: "#c8a951", color: "#1a1a2e" }}
                        disabled={loading}
                      >
                        {loading ? "Sending..." : "Submit Inquiry"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
