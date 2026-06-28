import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { useAuth } from "../services/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#1a1a2e" }}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src={logo} alt="RMI Logo" height="45" />
          <span className="fw-bold" style={{ color: "#c8a951", fontSize: "1.1rem" }}>
            Ritvik Metal Impex
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-1">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/products", label: "Products" },
              { to: "/gallery", label: "Gallery" },
              { to: "/contact", label: "Contact" },
            ].map(({ to, label }) => (
              <li className="nav-item" key={to}>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link px-3 ${isActive ? "fw-bold" : ""}`
                  }
                  style={({ isActive }) => ({
                    color: isActive ? "#c8a951" : "#e0e0e0",
                  })}
                  to={to}
                  end={to === "/"}
                >
                  {label}
                </NavLink>
              </li>
            ))}
            {token ? (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link px-3" style={{ color: "#e0e0e0" }} to="/admin/dashboard">
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-warning btn-sm ms-2" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <NavLink
                  className="btn btn-warning btn-sm ms-2 fw-bold"
                  style={{ color: "#1a1a2e" }}
                  to="/admin"
                >
                  Admin
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
