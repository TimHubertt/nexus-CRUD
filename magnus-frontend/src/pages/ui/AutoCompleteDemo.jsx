import { useState } from "react";

export default function AutoCompleteDemo() {
  const [singleValue, setSingleValue] = useState("");
  const [multiValues, setMultiValues] = useState([]);
  const [multiInput, setMultiInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMultiSuggestions, setShowMultiSuggestions] = useState(false);

  const cities = [
    "Hyderabad", "Bangalore", "Pune", "Chennai", "Mumbai", 
    "Delhi", "Kolkata", "Lucknow", "Ahmedabad", "Jaipur"
  ];
  
  const singleSuggestions = singleValue.trim() === "" 
    ? [] 
    : cities.filter(c => c.toLowerCase().includes(singleValue.toLowerCase())).slice(0, 5);
  
  const multiSuggestions = multiInput.trim() === "" 
    ? [] 
    : cities.filter(c => 
        c.toLowerCase().includes(multiInput.toLowerCase()) && 
        !multiValues.includes(c)
      ).slice(0, 5);

  return (
    <div className="card mb-4">
      <div className="card-header bg-info text-white">
        <h5 className="mb-0">Autocomplete - Single & Multiple Values</h5>
      </div>
      <div className="card-body">
        <div className="row">
          {/* Single Value Autocomplete */}
          <div className="col-md-6">
            <h6>Single Value Autocomplete</h6>
            <div style={{position: "relative"}}>
              <input 
                className="form-control" 
                value={singleValue} 
                onChange={(e) => {
                  setSingleValue(e.target.value); 
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                placeholder="Type city name..."
              />
              {showSuggestions && singleSuggestions.length > 0 && (
                <ul className="list-group position-absolute w-100" style={{zIndex: 1000}}>
                  {singleSuggestions.map(s => (
                    <li 
                      key={s} 
                      className="list-group-item list-group-item-action" 
                      onMouseDown={() => {
                        setSingleValue(s); 
                        setShowSuggestions(false);
                      }}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <small className="text-muted">Selected: {singleValue || "None"}</small>
          </div>

          {/* Multiple Values Autocomplete */}
          <div className="col-md-6">
            <h6>Multiple Values Autocomplete</h6>
            <div className="mb-2 d-flex flex-wrap gap-1">
              {multiValues.map(v => (
                <span key={v} className="badge bg-primary">
                  {v}{" "}
                  <button 
                    className="btn-close btn-close-white" 
                    style={{fontSize: "0.6rem"}} 
                    onClick={() => setMultiValues(multiValues.filter(x => x !== v))}
                  ></button>
                </span>
              ))}
            </div>
            <div style={{position: "relative"}}>
              <input 
                className="form-control" 
                value={multiInput} 
                onChange={(e) => {
                  setMultiInput(e.target.value); 
                  setShowMultiSuggestions(true);
                }}
                onFocus={() => setShowMultiSuggestions(true)}
                onBlur={() => setTimeout(() => setShowMultiSuggestions(false), 200)}
                placeholder="Add cities..."
              />
              {showMultiSuggestions && multiSuggestions.length > 0 && (
                <ul className="list-group position-absolute w-100" style={{zIndex: 1000}}>
                  {multiSuggestions.map(s => (
                    <li 
                      key={s} 
                      className="list-group-item list-group-item-action" 
                      onMouseDown={() => {
                        setMultiValues([...multiValues, s]); 
                        setMultiInput(""); 
                        setShowMultiSuggestions(false);
                      }}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <small className="text-muted">Selected: {multiValues.length} cities</small>
          </div>
        </div>
      </div>
    </div>
  );
}