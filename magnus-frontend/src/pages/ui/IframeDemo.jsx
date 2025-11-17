import { useState } from "react";

export default function IframesDemo() {
  const [currentUrl, setCurrentUrl] = useState("https://example.com");
  const [customUrl, setCustomUrl] = useState("");

  const presetUrls = [
    { name: "Example.com", url: "https://example.com" },
    { name: "Wikipedia", url: "https://en.wikipedia.org" },
    { name: "MDN Docs", url: "https://developer.mozilla.org" },
    { name: "W3Schools", url: "https://www.w3schools.com" }
  ];

  const loadCustomUrl = () => {
    if (customUrl.trim()) {
      // Ensure URL has protocol
      const url = customUrl.startsWith("http") ? customUrl : `https://${customUrl}`;
      setCurrentUrl(url);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header" style={{background: "#e83e8c", color: "#fff"}}>
        <h5 className="mb-0">iFrames - Embedded Content</h5>
      </div>
      <div className="card-body">
        <div className="mb-3">
          <h6>Preset URLs</h6>
          <div className="d-flex flex-wrap gap-2 mb-3">
            {presetUrls.map((preset, i) => (
              <button
                key={i}
                className={`btn btn-sm ${currentUrl === preset.url ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setCurrentUrl(preset.url)}
              >
                {preset.name}
              </button>
            ))}
          </div>

          <h6>Custom URL</h6>
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter URL (e.g., example.com)"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && loadCustomUrl()}
            />
            <button className="btn btn-outline-secondary" onClick={loadCustomUrl}>
              Load
            </button>
          </div>

          <div className="alert alert-info">
            <strong>Current URL:</strong> {currentUrl}
          </div>
        </div>

        {/* Standard iFrame */}
        <h6>Standard iFrame (16:9 Ratio)</h6>
        <div className="ratio ratio-16x9 mb-4">
          <iframe
            src={currentUrl}
            title="Standard iframe"
            sandbox="allow-same-origin allow-scripts allow-forms"
            style={{border: "2px solid #dee2e6", borderRadius: "8px"}}
          />
        </div>

        {/* Custom Height iFrame */}
        <h6>Custom Height iFrame (4:3 Ratio)</h6>
        <div className="ratio ratio-4x3 mb-4">
          <iframe
            src={currentUrl}
            title="Custom ratio iframe"
            sandbox="allow-same-origin allow-scripts"
            style={{border: "2px solid #dee2e6", borderRadius: "8px"}}
          />
        </div>

        {/* Small Preview iFrame */}
        <h6>Small Preview iFrame</h6>
        <div className="row">
          <div className="col-md-6">
            <div style={{height: "300px", border: "2px solid #dee2e6", borderRadius: "8px", overflow: "hidden"}}>
              <iframe
                src={currentUrl}
                title="Small preview iframe"
                sandbox="allow-same-origin allow-scripts"
                style={{width: "100%", height: "100%", border: "none"}}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="alert alert-warning">
              <h6>iFrame Notes:</h6>
              <ul className="mb-0">
                <li><strong>Sandbox:</strong> Restricts iframe capabilities for security</li>
                <li><strong>allow-same-origin:</strong> Allows content from the same origin</li>
                <li><strong>allow-scripts:</strong> Allows JavaScript execution</li>
                <li><strong>allow-forms:</strong> Allows form submission</li>
                <li>Some sites block iframe embedding (X-Frame-Options header)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* YouTube Embed Example */}
        <h6 className="mt-4">YouTube Video Embed Example</h6>
        <div className="ratio ratio-16x9">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{border: "2px solid #dee2e6", borderRadius: "8px"}}
          />
        </div>
      </div>
    </div>
  );
}