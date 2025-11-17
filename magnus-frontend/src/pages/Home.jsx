import React from 'react'

export default function Home() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="text-center">
        <h1 className=" fw-bold">Welcome to <div className="navbar-brand" style={{
          fontSize: "3rem",
          fontWeight: "700",
          background: "linear-gradient(90deg, #4e54c8, #8f94fb)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          letterSpacing: "1.5px",
          display: "inline-block",
        }}>

        Nexus</div></h1>
        <p className="text-muted" style={{ maxWidth: "480px", margin: "0 auto", lineHeight: "1.6" }}>
          Nexus is a streamlined platform showcasing efficient Create, Read, Update,
          and Delete operations with a clean, modern, and user-friendly interface.
          Feel free to explore the various features and UI components integrated into this application.
        </p>
        <h4 className="fw-bold mt-3">Let’s get started.</h4>
      </div>
    </div>
  );
}
