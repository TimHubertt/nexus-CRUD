import { useState, useEffect, useRef } from "react";

export default function SliderDemo() {
  const [value, setValue] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);

  const handleMouseDown = () => {
    setIsDragging(true);
  };
  
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (isDragging && sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const newValue = Math.round((x / rect.width) * 100);
      setValue(newValue);
    }
  };

  const handleTouchMove = (e) => {
    if (isDragging && sliderRef.current) {
      const touch = e.touches[0];
      const rect = sliderRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
      const newValue = Math.round((x / rect.width) * 100);
      setValue(newValue);
    }
  };

  useEffect(() => {
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("touchend", handleMouseUp);
    document.addEventListener("touchmove", handleTouchMove);
    
    return () => {
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("touchend", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
    };
  });

  return (
    <div className="card mb-4">
      <div className="card-header bg-secondary text-white">
        <h5 className="mb-0">Slider - Drag to Adjust</h5>
      </div>
      <div className="card-body">
        <div className="mb-3">
          <label className="form-label">
            Drag the slider: <strong>{value}</strong>
          </label>
          <div 
            ref={sliderRef} 
            className="position-relative" 
            style={{
              height: 40, 
              background: "#e9ecef", 
              borderRadius: 8, 
              cursor: "pointer"
            }} 
            onMouseDown={handleMouseDown}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* Progress Bar */}
            <div 
              style={{
                position: "absolute", 
                top: 0, 
                left: 0, 
                height: "100%", 
                width: `${value}%`, 
                background: "#0d6efd", 
                borderRadius: 8, 
                transition: isDragging ? "none" : "width 0.1s"
              }}
            ></div>
            
            {/* Draggable Handle */}
            <div 
              style={{
                position: "absolute", 
                top: "50%", 
                left: `${value}%`, 
                transform: "translate(-50%, -50%)", 
                width: 24, 
                height: 24, 
                background: "#fff", 
                border: "3px solid #0d6efd", 
                borderRadius: "50%", 
                cursor: "grab",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
              }}
            ></div>
          </div>
        </div>
        
        <div className="alert alert-info">
          <strong>Current Value:</strong> {value}
          <div className="mt-2">
            <small>
              Drag right to increase (0-100), drag left to decrease
            </small>
          </div>
        </div>

        {/* Additional Controls */}
        <div className="d-flex gap-2">
          <button 
            className="btn btn-sm btn-outline-secondary" 
            onClick={() => setValue(Math.max(0, value - 10))}
          >
            -10
          </button>
          <button 
            className="btn btn-sm btn-outline-secondary" 
            onClick={() => setValue(Math.min(100, value + 10))}
          >
            +10
          </button>
          <button 
            className="btn btn-sm btn-outline-danger" 
            onClick={() => setValue(0)}
          >
            Reset to 0
          </button>
          <button 
            className="btn btn-sm btn-outline-success" 
            onClick={() => setValue(100)}
          >
            Set to 100
          </button>
        </div>
      </div>
    </div>
  );
}