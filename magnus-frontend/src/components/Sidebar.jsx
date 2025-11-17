// src/components/Sidebar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar({ isOpen }) {
  const [openUI, setOpenUI] = useState(false);

  return (
    <div className={`sidebar-wrapper ${isOpen ? "open" : ""}`}>
      <div className="sidebar p-3">
        <h5 className="mb-4 fw-bold">Navigation</h5>

        <ul className="list-unstyled">
          <li className="mb-2">
            <Link to="/add-employee" className="nav-link-custom">Add Employee</Link>
          </li>

          <li className="mb-2">
            <Link to="/employee-list" className="nav-link-custom">Employee List</Link>
          </li>

          {/* Collapse */}
          <li className="mt-4">
            <div className="collapse-header" onClick={() => setOpenUI(!openUI)}>
              <span>UI Features </span>
              <span className="float-end">{openUI ? "▲" : "▼"}</span>
            </div>

            <ul className={`submenu ${openUI ? "submenu-open" : ""}`}>
              <li><Link to="/ui/tabs" className="submenu-link text-decoration-none text-dark">Tabs</Link></li>
              <li><Link to="/ui/menu" className="submenu-link text-decoration-none text-dark">Menu</Link></li>
              <li><Link to="/ui/autocomplete" className="submenu-link text-decoration-none text-dark">Autocomplete</Link></li>
              <li><Link to="/ui/collapse" className="submenu-link text-decoration-none text-dark">Collapse</Link></li>
              <li><Link to="/ui/images" className="submenu-link text-decoration-none text-dark">Images</Link></li>
              <li><Link to="/ui/slider" className="submenu-link text-decoration-none text-dark">Slider</Link></li>
              <li><Link to="/ui/tooltips" className="submenu-link text-decoration-none text-dark">Tooltips</Link></li>
              <li><Link to="/ui/popup" className="submenu-link text-decoration-none text-dark">Popups</Link></li>
              <li><Link to="/ui/links" className="submenu-link text-decoration-none text-dark">Links</Link></li>
              <li><Link to="/ui/css" className="submenu-link text-decoration-none text-dark">CSS Props</Link></li>
              <li><Link to="/ui/iframes" className="submenu-link text-decoration-none text-dark">iFrames</Link></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}
