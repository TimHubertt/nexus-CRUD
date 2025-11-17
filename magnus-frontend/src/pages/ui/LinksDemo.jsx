import { useState } from "react";

export default function LinksDemo() {
  const [linkStatus, setLinkStatus] = useState({});
  const [testing, setTesting] = useState({});

  const testLink = async (url, key) => {
    setTesting({...testing, [key]: true});
    try {
      const response = await fetch(url, {
        method: "HEAD",
        mode: "no-cors" // For CORS-restricted sites
      });
      setLinkStatus({...linkStatus, [key]: response.status || "CORS-blocked (likely working)"});
    } catch (error) {
      setLinkStatus({...linkStatus, [key]: "Failed/Unreachable"});
    }
    setTesting({...testing, [key]: false});
  };

  const links = [
    { name: "React Docs", url: "https://react.dev", key: "react", working: true },
    { name: "Google", url: "https://www.google.com", key: "google", working: true },
    { name: "GitHub", url: "https://github.com", key: "github", working: true },
    { name: "Broken Link", url: "https://thislinkdoesnotexist12345xyz.com", key: "broken", working: false },
    { name: "Invalid URL", url: "https://definitelynotavalidurl999.fake", key: "invalid", working: false }
  ];

  return (
    <div className="card mb-4">
      <div className="card-header" style={{background: "#20c997", color: "#fff"}}>
        <h5 className="mb-0">Links - Working, Broken, Image Links, Status Codes</h5>
      </div>
      <div className="card-body">
        {/* Working & Broken Links */}
        <h6>Link Testing</h6>
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Link Name</th>
                <th>URL</th>
                <th>Expected</th>
                <th>Action</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {links.map(link => (
                <tr key={link.key}>
                  <td>
                    <a 
                      href={link.url} 
                      target="_blank" 
                      rel="noreferrer"
                      className={link.working ? "text-success" : "text-danger"}
                    >
                      {link.name}
                    </a>
                  </td>
                  <td><small className="text-muted">{link.url}</small></td>
                  <td>
                    <span className={`badge ${link.working ? "bg-success" : "bg-danger"}`}>
                      {link.working ? "Working" : "Broken"}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn btn-sm btn-outline-primary" 
                      onClick={() => testLink(link.url, link.key)}
                      disabled={testing[link.key]}
                    >
                      {testing[link.key] ? "Testing..." : "Test"}
                    </button>
                  </td>
                  <td>
                    {linkStatus[link.key] && (
                      <span className="badge bg-info">
                        {linkStatus[link.key]}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Image Links */}
        <h6 className="mt-4">Image Links</h6>
        <p>Click on the images to navigate</p>
        <div className="d-flex gap-3 flex-wrap">
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            <img 
              src="https://picsum.photos/seed/react/150/100" 
              alt="React Docs" 
              style={{
                cursor: "pointer", 
                border: "2px solid #ddd",
                borderRadius: 8,
                transition: "transform 0.2s"
              }}
              onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
            />
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <img 
              src="https://picsum.photos/seed/github/150/100" 
              alt="GitHub" 
              style={{
                cursor: "pointer", 
                border: "2px solid #ddd",
                borderRadius: 8,
                transition: "transform 0.2s"
              }}
              onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
            />
          </a>
        </div>

        {/* HTTP Status Codes Reference */}
        <div className="alert alert-info mt-4">
          <h6>Common HTTP Status Codes:</h6>
          <ul className="mb-0">
            <li><strong>200</strong> - OK (Success)</li>
            <li><strong>301/302</strong> - Redirect</li>
            <li><strong>404</strong> - Not Found</li>
            <li><strong>500</strong> - Server Error</li>
            <li><strong>CORS-blocked</strong> - Browser security restriction (link may still work)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}