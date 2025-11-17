import { useState } from "react";

export default function CollapsibleDemo() {
  // Single Collapse (Accordion Behavior - only one open at a time)
  const [openSingle, setOpenSingle] = useState(null);
  
  // Multiple Accordion (All can be open simultaneously)
  const [multi, setMulti] = useState({acc1: false, acc2: false, acc3: false});

  // Handle single collapse - close others when opening one
  const handleSingleToggle = (section) => {
    setOpenSingle(openSingle === section ? null : section);
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-warning">
        <h5 className="mb-0">Collapsible Content - Single & Multiple</h5>
      </div>
      <div className="card-body">
        
        {/* Single Collapse (Accordion Style - Only One Open) */}
        <h6>Single Collapse (Only One Opens at a Time)</h6>
        <p className="text-muted small">Opening one section automatically closes the previously opened section</p>
        
        <div className="mb-3">
          <button 
            className="btn btn-outline-primary me-2 mb-2" 
            onClick={() => handleSingleToggle("section1")}
          >
            {openSingle === "section1" ? "Hide" : "Show"} Section 1
          </button>
          <div className={`collapse ${openSingle === "section1" ? "show" : ""} mt-2`}>
            <div className="card card-body bg-light">
              <strong>Section 1 Content</strong>
              <p className="mb-0">This is the first collapsible section. When you open Section 2 or 3, this will automatically close.</p>
            </div>
          </div>
        </div>

        <div className="mb-3">
          <button 
            className="btn btn-outline-success me-2 mb-2" 
            onClick={() => handleSingleToggle("section2")}
          >
            {openSingle === "section2" ? "Hide" : "Show"} Section 2
          </button>
          <div className={`collapse ${openSingle === "section2" ? "show" : ""} mt-2`}>
            <div className="card card-body bg-light">
              <strong>Section 2 Content</strong>
              <p className="mb-0">This is the second collapsible section. Try opening Section 1 or 3 - this will close automatically.</p>
            </div>
          </div>
        </div>

        <div className="mb-3">
          <button 
            className="btn btn-outline-info me-2 mb-2" 
            onClick={() => handleSingleToggle("section3")}
          >
            {openSingle === "section3" ? "Hide" : "Show"} Section 3
          </button>
          <div className={`collapse ${openSingle === "section3" ? "show" : ""} mt-2`}>
            <div className="card card-body bg-light">
              <strong>Section 3 Content</strong>
              <p className="mb-0">This is the third collapsible section. Notice: Only one section can open at any time</p>
            </div>
          </div>
        </div>

        <hr className="my-4" />

        {/* Multiple Accordion (All Can Be Open) */}
        <h6>Multiple Accordion (All Can Open Simultaneously)</h6>
        <p className="text-muted small">You can open multiple sections at the same time - they don't interfere with each other</p>
        
        <div className="accordion">
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button 
                className={`accordion-button ${!multi.acc1 ? "collapsed" : ""}`}
                onClick={() => setMulti({...multi, acc1: !multi.acc1})}
              >
                Accordion Section 1
              </button>
            </h2>
            <div className={`accordion-collapse collapse ${multi.acc1 ? "show" : ""}`}>
              <div className="accordion-body">
                <strong>Multi-Section Content 1</strong>
                <p className="mb-0">This accordion allows multiple sections to be open. Try opening Section 2 and 3 - they all stay open!</p>
              </div>
            </div>
          </div>
          
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button 
                className={`accordion-button ${!multi.acc2 ? "collapsed" : ""}`}
                onClick={() => setMulti({...multi, acc2: !multi.acc2})}
              >
                Accordion Section 2
              </button>
            </h2>
            <div className={`accordion-collapse collapse ${multi.acc2 ? "show" : ""}`}>
              <div className="accordion-body">
                <strong>Multi-Section Content 2</strong>
                <p className="mb-0">All three sections can be open at the same time. This is useful for FAQs or documentation.</p>
              </div>
            </div>
          </div>
          
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button 
                className={`accordion-button ${!multi.acc3 ? "collapsed" : ""}`}
                onClick={() => setMulti({...multi, acc3: !multi.acc3})}
              >
                Accordion Section 3
              </button>
            </h2>
            <div className={`accordion-collapse collapse ${multi.acc3 ? "show" : ""}`}>
              <div className="accordion-body">
                <strong>Multi-Section Content 3</strong>
                <p className="mb-0">Each section operates independently. Opening one doesn't affect the others.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Explanation */}
        <div className="alert alert-info mt-4">
          <h6 className="alert-heading">Key Differences:</h6>
          <ul className="mb-0">
            <li><strong>Single Collapse:</strong> Only one section open at a time (accordion behavior)</li>
            <li><strong>Multiple Accordion:</strong> All sections can be open simultaneously (independent toggles)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}