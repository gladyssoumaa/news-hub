import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <div style={{ padding: "10px 0 35px 0", display: "flex", justifyContent: "center" }}>
      <input 
        type="text" 
        placeholder="Search editorial archives..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)}
        style={{
          /* FIXED: Dropped width to 30% and set background to white */
          width: "30%",
          padding: "12px 16px",
          fontSize: "0.95rem",
          borderRadius: "6px",
          border: "1px solid #78716c",
          backgroundColor: "#ffffff",
          color: "#1c1917",
          outline: "none",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)",
          boxSizing: "border-box"
        }}
      />
    </div>
  );
}

export default SearchBar;
