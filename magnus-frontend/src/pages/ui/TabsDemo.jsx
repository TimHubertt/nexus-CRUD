import { useState } from "react";

export default function TabsDemo() {
  const [activeTab, setActiveTab] = useState("single");
  const [nestedTab, setNestedTab] = useState("nested1");

  return (
    <div className="card mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Multiple Tabs</h5>
      </div>
      <div className="card-body">
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === "single" ? "active" : ""}`} 
              onClick={() => setActiveTab("single")}
            >
              Single Tab
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === "nested" ? "active" : ""}`} 
              onClick={() => setActiveTab("nested")}
            >
              Nested Tabs
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === "dynamic" ? "active" : ""}`} 
              onClick={() => setActiveTab("dynamic")}
            >
              Dynamic Content
            </button>
          </li>
        </ul>

        <div className="mt-3 p-3 border">
          {activeTab === "single" && (
            <div>
              <h6>Single Tab Content</h6>
              <p>This is a simple tab with static content.</p>
            </div>
          )}
          
          {activeTab === "nested" && (
            <div>
              <h6>Nested Tabs Example</h6>
              <ul className="nav nav-pills mt-2">
                <li className="nav-item">
                  <button 
                    className={`nav-link ${nestedTab === "nested1" ? "active" : ""}`} 
                    onClick={() => setNestedTab("nested1")}
                  >
                    Sub 1
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link ${nestedTab === "nested2" ? "active" : ""}`} 
                    onClick={() => setNestedTab("nested2")}
                  >
                    Sub 2
                  </button>
                </li>
              </ul>
              <div className="mt-2 p-2 bg-light">
                {nestedTab === "nested1" && <p>Nested content 1</p>}
                {nestedTab === "nested2" && <p>Nested content 2</p>}
              </div>
            </div>
          )}
          
          {activeTab === "dynamic" && (
            <div>
              <h6>Dynamic Tab (Dynamic content shown)</h6>
              <p>Tab loaded at: {new Date().toLocaleTimeString()}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}