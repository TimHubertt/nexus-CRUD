import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import AddEmployee from "./pages/AddEmployee.jsx";
import ViewEmployee from "./pages/ViewEmployee.jsx";
import EditEmployee from "./pages/EditEmployee.jsx";

// UI Demo pages
import TabsDemo from "./pages/ui/TabsDemo";
import MenuDemo from "./pages/ui/MenuDemo";
import AutoCompleteDemo from "./pages/ui/AutoCompleteDemo";
import CollapseDemo from "./pages/ui/CollapseDemo";
import ImagesDemo from "./pages/ui/ImagesDemo";
import SliderDemo from "./pages/ui/SliderDemo";
import TooltipsDemo from "./pages/ui/TooltipsDemo";
import PopupDemo from "./pages/ui/PopupDemo";
import LinksDemo from "./pages/ui/LinksDemo";
import CSSDemo from "./pages/ui/CSSDemo";
import IframeDemo from "./pages/ui/IframeDemo";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {

  // ---- Sidebar state ----
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <>
      <ToastContainer position="top-center" autoClose={2000} />

      <Router>

        <Navbar toggleSidebar={toggleSidebar} isShifted = {isSidebarOpen} />
        {/* Sidebar (always rendered once) */}
         
        <div className="d-flex" style={{ minHeight: "100vh" }}>
          
          
         <Sidebar isOpen={isSidebarOpen} />

          {/* Main content */}
          <div  className={`main-content flex-grow-1 p-3 ${isSidebarOpen ? "shifted" : ""}`} 
          style={{ transition: "margin-left 0.3s ease" }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add-employee" element={<AddEmployee />} />
              <Route path="/employee-list" element={<ViewEmployee />} />
              <Route path="/edit-employee/:id" element={<EditEmployee />} />

              {/* UI Demos */}
              <Route path="/ui/tabs" element={<TabsDemo />} />
              <Route path="/ui/menu" element={<MenuDemo />} />
              <Route path="/ui/autocomplete" element={<AutoCompleteDemo />} />
              <Route path="/ui/collapse" element={<CollapseDemo />} />
              <Route path="/ui/images" element={<ImagesDemo />} />
              <Route path="/ui/slider" element={<SliderDemo />} />
              <Route path="/ui/tooltips" element={<TooltipsDemo />} />
              <Route path="/ui/popup" element={<PopupDemo />} />
              <Route path="/ui/links" element={<LinksDemo />} />
              <Route path="/ui/css" element={<CSSDemo />} />
              <Route path="/ui/iframes" element={<IframeDemo />} />
            </Routes>
          </div>

        </div>
      </Router>
    </>
  );
}

export default App;
