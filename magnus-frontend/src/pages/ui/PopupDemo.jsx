import { useState } from "react";

export default function PopupDemo() {
  const [modal, setModal] = useState(false);
  const [position, setPosition] = useState(null);
  const [popupData, setPopupData] = useState({ type: "", message: "" });

  // Alert Box
  const showAlert = () => {
    alert("This is an Alert Box!");
  };

  // Confirm Box
  const showConfirm = () => {
    if (confirm("Are you sure you want to proceed?")) {
      alert("Confirmed!");
    } else {
      alert("Cancelled!");
    }
  };

  // Prompt Box
  const showPrompt = () => {
    const name = prompt("Enter your name:");
    if (name) {
      alert(`Hello, ${name}!`);
    }
  };

  // Duplicate Tab
  const duplicateTab = () => {
    window.open(window.location.href, "_blank");
  };

  // Open Popup in New Window
  const openPopupWindow = () => {
    window.open(
      window.location.href, 
      "popup", 
      "width=600,height=400,left=100,top=100"
    );
  };

  return (
    <div className="card mb-4">
      <div className="card-header" style={{background: "#6f42c1", color: "#fff"}}>
        <h5 className="mb-0">Popups - All Types</h5>
      </div>
      <div className="card-body">
        {/* Browser Native Popups */}
        <h6>Browser Native Popups</h6>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <button className="btn btn-outline-primary" onClick={showAlert}>
            Alert Box
          </button>
          <button className="btn btn-outline-success" onClick={showConfirm}>
            Confirm Box
          </button>
          <button className="btn btn-outline-info" onClick={showPrompt}>
            Prompt Box
          </button>
        </div>

        {/* Window Popups */}
        <h6>Window Popups</h6>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <button className="btn btn-outline-warning" onClick={duplicateTab}>
            Duplicate Tab
          </button>
          <button className="btn btn-outline-secondary" onClick={openPopupWindow}>
            Popup Window
          </button>
        </div>

        {/* In-Window Modal */}
        <h6>In-Window Modal</h6>
        <div className="mb-3">
          <button className="btn btn-outline-danger" onClick={() => setModal(true)}>
            Open Modal
          </button>
        </div>

        {/* Position-based Popups */}
        <h6>Position-based Popups</h6>
        <div className="d-flex flex-wrap gap-2">
          <button 
            className="btn btn-sm btn-secondary" 
            onClick={() => setPosition("top")}
          >
            Popup Top-Left
          </button>
          <button 
            className="btn btn-sm btn-secondary" 
            onClick={() => setPosition("top-right")}
          >
            Popup Top-Right
          </button>
          <button 
            className="btn btn-sm btn-secondary" 
            onClick={() => setPosition("center")}
          >
            Popup Center
          </button>
          <button 
            className="btn btn-sm btn-secondary" 
            onClick={() => setPosition("bottom-left")}
          >
            Popup Bottom-Left
          </button>
          <button 
            className="btn btn-sm btn-secondary" 
            onClick={() => setPosition("bottom-right")}
          >
            Popup Bottom-Right
          </button>
        </div>

        {/* Modal Popup */}
        {modal && (
          <div 
            className="modal d-block" 
            style={{background: "rgba(0,0,0,0.5)"}} 
            onClick={() => setModal(false)}
          >
            <div 
              className="modal-dialog modal-dialog-centered" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">In-Window Modal</h5>
                  <button 
                    className="btn-close" 
                    onClick={() => setModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <p>This is a modal that appears within the same window.</p>
                  <p>It has an overlay background and can be closed by clicking outside or the close button.</p>
                </div>
                <div className="modal-footer">
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => setModal(false)}
                  >
                    Close
                  </button>
                  <button 
                    className="btn btn-primary" 
                    onClick={() => {
                      alert("Action confirmed!");
                      setModal(false);
                    }}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Positioned Popups */}
        {position && (
          <div 
            style={{
              position: "fixed", 
              left: position.includes("right") ? "auto" : position === "center" ? "50%" : "20px",
              right: position.includes("right") ? "20px" : "auto",
              top: position.includes("top") ? "20px" : position === "center" ? "50%" : "auto",
              bottom: position.includes("bottom") ? "20px" : "auto",
              transform: position === "center" ? "translate(-50%, -50%)" : "none",
              background: "#fff", 
              border: "2px solid #6f42c1", 
              padding: 20, 
              borderRadius: 8, 
              zIndex: 9999, 
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              minWidth: 250
            }}
          >
            <h6>Popup at {position}</h6>
            <p>This popup appears at the {position} position of the screen.</p>
            <button 
              className="btn btn-sm btn-primary" 
              onClick={() => setPosition(null)}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}