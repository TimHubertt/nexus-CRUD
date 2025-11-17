import React from "react";
import { Link } from "react-router-dom";

function Navbar({ toggleSidebar, isShifted }) {
  return (
    <nav
      className={`navbar px-2 shadow-sm ${isShifted ? "shifted" : ""}`}
      style={{
        background: "rgba(255, 255, 255, 0.91)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        transition: "margin-left 0.3s ease",
      }}
    >
     
      {/* Hamburger Button */}
      <button
        className="btn btn-toggle me-3 "
        onClick={toggleSidebar}
      >
        <i className="bi bi-list fs-3"></i>
      </button>

      {/* Brand */}
      <Link
        to="/"
        className="navbar-brand mb-0"
        style={{
          fontSize: "2rem",
          fontWeight: "700",
          background: "linear-gradient(90deg, #4e54c8, #8f94fb)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          letterSpacing: "1.5px",
        }}>

        Nexus
      </Link>

      {/* Right side items if needed */}
      <div className="ms-auto d-flex align-items-center gap-3">

        {/* Future Buttons */}
        {/* <button className="btn btn-outline-primary">Login</button> */}
      </div>
    </nav>
  );
}

export default Navbar;
