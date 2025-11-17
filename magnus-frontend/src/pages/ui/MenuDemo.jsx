import { useState } from "react";

export default function MenuComponent() {
  const [openMenu, setOpenMenu] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  return (
    <div className="card mb-4">
      <div className="card-header bg-success text-white">
        <h5 className="mb-0">Menu - Single & Submenus</h5>
      </div>
      <div className="card-body">
        <div className="d-flex gap-3 flex-wrap">
          
          {/* Simple Single Menu */}
          <div className="dropdown">
            <button 
              className="btn btn-primary dropdown-toggle" 
              onClick={() => setOpenMenu(openMenu === "single" ? null : "single")}
            >
              Single Menu
            </button>
            <ul 
              className={`dropdown-menu ${openMenu === "single" ? "show" : ""}`} 
              style={{position: "absolute"}}
            >
              <li><button className="dropdown-item">Action</button></li>
              <li><button className="dropdown-item">Another action</button></li>
              <li><button className="dropdown-item">Something else</button></li>
            </ul>
          </div>

          {/* Menu with Real Working Submenus */}
          <div className="dropdown" style={{position: "relative"}}>
            <button 
              className="btn btn-success dropdown-toggle" 
              onClick={() => {
                setOpenMenu(openMenu === "submenu" ? null : "submenu");
                setOpenSubmenu(null); // Close any open submenu
              }}
            >
              Menu with Submenus
            </button>
            <ul 
              className={`dropdown-menu ${openMenu === "submenu" ? "show" : ""}`} 
              style={{position: "absolute", minWidth: "200px"}}
            >
              <li><button className="dropdown-item">Dashboard</button></li>
              
              {/* Products Submenu */}
              <li 
                style={{position: "relative"}}
                onMouseEnter={() => setOpenSubmenu("products")}
                onMouseLeave={() => setOpenSubmenu(null)}
              >
                <button className="dropdown-item d-flex justify-content-between align-items-center">
                  Products <span>▶</span>
                </button>
                {openSubmenu === "products" && (
                  <ul 
                    className="dropdown-menu show" 
                    style={{
                      position: "absolute",
                      left: "100%",
                      top: "0",
                      minWidth: "180px"
                    }}
                  >
                    <li><button className="dropdown-item">Electronics</button></li>
                    <li><button className="dropdown-item">Clothing</button></li>
                    <li><button className="dropdown-item">Books</button></li>
                    <li><button className="dropdown-item">Home & Kitchen</button></li>
                  </ul>
                )}
              </li>

              {/* Services Submenu */}
              <li 
                style={{position: "relative"}}
                onMouseEnter={() => setOpenSubmenu("services")}
                onMouseLeave={() => setOpenSubmenu(null)}
              >
                <button className="dropdown-item d-flex justify-content-between align-items-center">
                  Services <span>▶</span>
                </button>
                {openSubmenu === "services" && (
                  <ul 
                    className="dropdown-menu show" 
                    style={{
                      position: "absolute",
                      left: "100%",
                      top: "0",
                      minWidth: "180px"
                    }}
                  >
                    <li><button className="dropdown-item">Web Development</button></li>
                    <li><button className="dropdown-item">Mobile Apps</button></li>
                    <li><button className="dropdown-item">Cloud Services</button></li>
                    <li><button className="dropdown-item">Consulting</button></li>
                  </ul>
                )}
              </li>

              <li><hr className="dropdown-divider" /></li>
              <li><button className="dropdown-item">Settings</button></li>
            </ul>
          </div>
           </div>

        {/* Vertical Menu Example */}
        <div className="mt-4">
          <h6>Vertical Navigation Menu</h6>
          <ul className="list-group" style={{maxWidth: "250px"}}>
            <li className="list-group-item list-group-item-action active">
              <strong>Dashboard</strong>
            </li>
            <li className="list-group-item list-group-item-action">
              <i className="bi bi-person"></i> Profile
            </li>
            <li className="list-group-item list-group-item-action">
              <i className="bi bi-folder"></i> Projects
            </li>
            <li className="list-group-item list-group-item-action">
              <i className="bi bi-graph-up"></i> Reports
            </li>
            <li className="list-group-item list-group-item-action">
              <i className="bi bi-gear"></i> Settings
            </li>
          </ul>
        </div>

        {/* Explanation */}
        <div className="alert alert-info mt-4">
          <h6 className="alert-heading">Menu Features:</h6>
          <ul className="mb-0">
            <li><strong>Single Menu:</strong> Simple dropdown with basic items</li>
            <li><strong>Submenu:</strong> Hover over "Products" or "Services" to see nested menus</li>
            
            <li><strong>Vertical:</strong> Side navigation style menu</li>
          </ul>
        </div>
      </div>
    </div>
  );
}