import { useState } from "react";

export default function CSSDemo() {
  const [progress, setProgress] = useState(60);
  const [loading, setLoading] = useState(false);

  const simulateLoading = () => {
    setLoading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setLoading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  return (
    <div className="card mb-4">
      <div className="card-header" style={{background: "#fd7e14", color: "#fff"}}>
        <h5 className="mb-0">CSS Properties - Links, Labels, Buttons, Alerts, Progress Bars</h5>
      </div>
      <div className="card-body">
        {/* Styled Links */}
        <div className="mb-4">
          <h6>Styled Links</h6>
          <div className="d-flex flex-wrap gap-3">
            <a href="#" className="link-primary">Primary Link</a>
            <a href="#" className="link-success">Success Link</a>
            <a href="#" className="link-danger">Danger Link</a>
            <a href="#" className="link-warning">Warning Link</a>
            <a href="#" className="link-info">Info Link</a>
            <a href="#" className="link-secondary">Secondary Link</a>
          </div>
          <div className="mt-2">
            <a href="#" className="text-decoration-none">No underline link</a> | 
            <a href="#" className="fw-bold ms-2">Bold link</a> | 
            <a href="#" className="fst-italic ms-2">Italic link</a>
          </div>
        </div>

        {/* Labels & Badges */}
        <div className="mb-4">
          <h6>Labels & Badges</h6>
          <div className="d-flex flex-wrap gap-2 mb-2">
            <span className="badge bg-primary">Primary</span>
            <span className="badge bg-secondary">Secondary</span>
            <span className="badge bg-success">Success</span>
            <span className="badge bg-danger">Danger</span>
            <span className="badge bg-warning text-dark">Warning</span>
            <span className="badge bg-info text-dark">Info</span>
            <span className="badge bg-dark">Dark</span>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <span className="badge rounded-pill bg-primary">Pill Badge</span>
            <span className="badge bg-primary">
              Notifications <span className="badge bg-danger">9</span>
            </span>
          </div>
        </div>

        {/* Styled Buttons */}
        <div className="mb-4">
          <h6>Styled Buttons</h6>
          <div className="d-flex flex-wrap gap-2 mb-2">
            <button className="btn btn-primary">Primary</button>
            <button className="btn btn-secondary">Secondary</button>
            <button className="btn btn-success">Success</button>
            <button className="btn btn-danger">Danger</button>
            <button className="btn btn-warning">Warning</button>
            <button className="btn btn-info">Info</button>
          </div>
          <div className="d-flex flex-wrap gap-2 mb-2">
            <button className="btn btn-outline-primary">Outline Primary</button>
            <button className="btn btn-outline-success">Outline Success</button>
            <button className="btn btn-outline-danger">Outline Danger</button>
          </div>
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <button className="btn btn-primary btn-sm">Small</button>
            <button className="btn btn-primary">Regular</button>
            <button className="btn btn-primary btn-lg">Large</button>
            <button className="btn btn-primary" disabled>Disabled</button>
          </div>
        </div>

        {/* Alerts */}
        <div className="mb-4">
          <h6>Alerts</h6>
          <div className="alert alert-primary" role="alert">
            This is a primary alert with <a href="#" className="alert-link">an example link</a>.
          </div>
          <div className="alert alert-success" role="alert">
            <strong>Success!</strong> Your action was completed successfully.
          </div>
          <div className="alert alert-warning" role="alert">
            <strong>Warning!</strong> Please check the following items.
          </div>
          <div className="alert alert-danger" role="alert">
            <strong>Error!</strong> Something went wrong.
          </div>
          <div className="alert alert-info" role="alert">
            <strong>Info:</strong> Here's some useful information.
          </div>
        </div>

        {/* Progress Bars */}
        <div className="mb-4">
          <h6>Progress Bars</h6>
          
          {/* Basic Progress Bar */}
          <label className="form-label">Basic Progress Bar</label>
          <div className="progress mb-3" style={{height: 25}}>
            <div 
              className="progress-bar" 
              style={{width: `${progress}%`}}
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              {progress}%
            </div>
          </div>

          {/* Striped Progress Bar */}
          <label className="form-label">Striped Progress Bar</label>
          <div className="progress mb-3" style={{height: 25}}>
            <div 
              className="progress-bar progress-bar-striped" 
              style={{width: `${progress}%`}}
            >
              {progress}%
            </div>
          </div>

          {/* Animated Progress Bar */}
          <label className="form-label">Animated Progress Bar</label>
          <div className="progress mb-3" style={{height: 25}}>
            <div 
              className={`progress-bar progress-bar-striped ${loading ? "progress-bar-animated" : ""}`}
              style={{width: `${progress}%`}}
            >
              {progress}%
            </div>
          </div>

          {/* Colored Progress Bars */}
          <label className="form-label">Colored Progress Bars</label>
          <div className="progress mb-2" style={{height: 20}}>
            <div className="progress-bar bg-success" style={{width: "25%"}}>25%</div>
          </div>
          <div className="progress mb-2" style={{height: 20}}>
            <div className="progress-bar bg-info" style={{width: "50%"}}>50%</div>
          </div>
          <div className="progress mb-3" style={{height: 20}}>
            <div className="progress-bar bg-warning" style={{width: "75%"}}>75%</div>
          </div>

          {/* Controls */}
          <div className="d-flex gap-2">
            <button 
              className="btn btn-sm btn-outline-primary" 
              onClick={() => setProgress(Math.min(100, progress + 10))}
            >
              Increase +10
            </button>
            <button 
              className="btn btn-sm btn-outline-secondary" 
              onClick={() => setProgress(Math.max(0, progress - 10))}
            >
              Decrease -10
            </button>
            <button 
              className="btn btn-sm btn-outline-success" 
              onClick={simulateLoading}
              disabled={loading}
            >
              {loading ? "Loading..." : "Simulate Loading"}
            </button>
            <button 
              className="btn btn-sm btn-outline-danger" 
              onClick={() => setProgress(0)}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Custom Styled Elements */}
        <div className="mb-3">
          <h6>Custom CSS Styling Examples</h6>
          <div className="d-flex gap-3 flex-wrap">
            <div 
              style={{
                padding: "15px 20px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                borderRadius: "10px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
              }}
            >
              Gradient Box
            </div>
            <div 
              style={{
                padding: "15px 20px",
                border: "3px dashed #28a745",
                borderRadius: "10px",
                background: "#f8f9fa"
              }}
            >
              Dashed Border
            </div>
            <div 
              style={{
                padding: "15px 20px",
                background: "#fff",
                borderRadius: "10px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                transform: "rotate(-2deg)"
              }}
            >
              Rotated Shadow
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}