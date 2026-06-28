import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#1a1a2e", color: "#e0e0e0" }} className="mt-5 pt-5 pb-3">
      <div className="container">
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img src={logo} alt="RMI" height="40" />
              <span className="fw-bold" style={{ color: "#c8a951" }}>Ritvik Metal Impex</span>
            </div>
            <p style={{ color: "#aaa", fontSize: "0.9rem" }}>
              Leading supplier of industrial fasteners, forged components, washers, flanges, and metal products across India and worldwide.
            </p>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold mb-3" style={{ color: "#c8a951" }}>Quick Links</h6>
            <ul className="list-unstyled">
              {["/", "/about", "/products", "/gallery", "/contact"].map((path, i) => (
                <li key={path} className="mb-1">
                  <Link to={path} style={{ color: "#aaa", textDecoration: "none", fontSize: "0.9rem" }}>
                    {["Home", "About Us", "Products", "Gallery", "Contact"][i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold mb-3" style={{ color: "#c8a951" }}>Contact Info</h6>
            <p style={{ color: "#aaa", fontSize: "0.9rem" }}>
              📧 info@ritvikmetalimpex.com<br />
              📞 +91 98765 43210<br />
              📍 Mumbai, Maharashtra, India
            </p>
          </div>
        </div>

        <hr style={{ borderColor: "#333" }} />
        <p className="text-center mb-0" style={{ color: "#666", fontSize: "0.85rem" }}>
          © {new Date().getFullYear()} Ritvik Metal Impex. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
