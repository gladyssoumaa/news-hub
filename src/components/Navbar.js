import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #1e1b4b 0%, #311042 100%)",
        padding: "20px 40px",
        borderBottom: "2px solid #ff007f",
        marginBottom: "30px",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)",

        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: "sans-serif",
          fontSize: "2rem",
          fontWeight: "900",
          letterSpacing: "1px",
          background: "linear-gradient(to right, #38bdf8, #f43f5e)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        🚀 News Hub
      </h1>
    </nav>
  );
}

export default Navbar;
