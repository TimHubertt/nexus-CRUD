import { useState } from "react";

export default function TooltipsDemo() {
  const [tooltip, setTooltip] = useState({show: false, text: "", x: 0, y: 0});

  const showTooltip = (e, text) => {
    const rect = e.target.getBoundingClientRect();
    setTooltip({
      show: true, 
      text, 
      x: rect.left + rect.width / 2, 
      y: rect.top - 5
    });
  };

  const hideTooltip = () => {
    setTooltip({...tooltip, show: false});
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">Tooltips</h5>
      </div>
      <div className="card-body">
        <p>Hover over the buttons to see tooltips</p>
        
        <div className="d-flex flex-wrap gap-2 mb-4">
          <button 
            className="btn btn-primary" 
            onMouseEnter={(e) => showTooltip(e, "Primary Action")} 
            onMouseLeave={hideTooltip}
          >
            Primary
          </button>
          <button 
            className="btn btn-success" 
            onMouseEnter={(e) => showTooltip(e, "Success Action")} 
            onMouseLeave={hideTooltip}
          >
            Success
          </button>
          <button 
            className="btn btn-warning" 
            onMouseEnter={(e) => showTooltip(e, "Warning Action")} 
            onMouseLeave={hideTooltip}
          >
            Warning
          </button>
          <button 
            className="btn btn-danger" 
            onMouseEnter={(e) => showTooltip(e, "Danger Action")} 
            onMouseLeave={hideTooltip}
          >
            Danger
          </button>
          <button 
            className="btn btn-info" 
            onMouseEnter={(e) => showTooltip(e, "Information")} 
            onMouseLeave={hideTooltip}
          >
            Info
          </button>
        </div>

        <div className="alert alert-info">
          <strong>Interactive Tooltip Elements:</strong>
          <div className="mt-2">
            <span 
              className="badge bg-primary me-2" 
              style={{cursor: "pointer"}}
              onMouseEnter={(e) => showTooltip(e, "This is a badge")} 
              onMouseLeave={hideTooltip}
            >
              Hover me
            </span>
            <span 
              className="text-decoration-underline" 
              style={{cursor: "help"}}
              onMouseEnter={(e) => showTooltip(e, "Additional help text")} 
              onMouseLeave={hideTooltip}
            >
              Underlined text
            </span>
          </div>
        </div>

        {/* Tooltip Display */}
        {tooltip.show && (
          <div 
            style={{
              position: "fixed", 
              left: tooltip.x, 
              top: tooltip.y, 
              transform: "translate(-50%, -100%)", 
              background: "#000", 
              color: "#fff", 
              padding: "6px 10px", 
              borderRadius: 4, 
              fontSize: 12, 
              zIndex: 9999, 
              pointerEvents: "none",
              whiteSpace: "nowrap",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
            }}
          >
            {tooltip.text}
            {/* Tooltip Arrow */}
            <div 
              style={{
                position: "absolute",
                bottom: -4,
                left: "50%",
                transform: "translateX(-50%)",
                width: 0,
                height: 0,
                borderLeft: "4px solid transparent",
                borderRight: "4px solid transparent",
                borderTop: "4px solid #000"
              }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
}