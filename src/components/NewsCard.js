import React from "react";

function NewsCard({ article, index }) {
  const palettes = [
    "linear-gradient(135deg, #f43f5e 0%, #f59e0b 100%)",
    "linear-gradient(135deg, #3b82f6 0%, #ec4899 100%)",
    "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
    "linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)"
  ];
  
  const currentPalette = palettes[index % palettes.length];

  return (
    <div style={{
      display: "flex",
      flexDirection: "row",
      /* FIXED: Replaced white backing with the exact dark indigo gradient from the Navbar */
      background: "linear-gradient(135deg, #1e1b4b 0%, #311042 100%)",
      borderRadius: "14px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
      overflow: "hidden",
      marginBottom: "25px",
      height: "240px",
      width: "100%",
      /* FIXED: Adjusted border color to seamlessly blend into the magazine background */
      border: "1px solid #312e81"
    }}>
      
      <div style={{
        width: "180px",
        minWidth: "180px",
        height: "100%",
        background: currentPalette,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px"
      }}>
        <span style={{ fontSize: "2.5rem", filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.2))" }}>✨</span>
        <span style={{ 
          fontSize: "0.8rem", 
          fontWeight: "900", 
          color: "white", 
          letterSpacing: "1.5px",
          fontFamily: "sans-serif",
          textShadow: "0 2px 4px rgba(0,0,0,0.3)"
        }}>HOT TOPIC</span>
      </div>

      <div style={{
        padding: "25px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        flex: 1,
        fontFamily: "sans-serif"
      }}>
        <div style={{ overflow: "hidden" }}>
          {/* FIXED: Swapped headline to clean white text */}
          <h2 style={{ margin: "0 0 10px 0", fontSize: "1.35rem", color: "#f8fafc", lineHeight: "1.3" }}>
            {article.title}
          </h2>
          {/* FIXED: Swapped descriptions to high-contrast soft grey text */}
          <p style={{ 
            margin: 0, 
            color: "#cbd5e1", 
            fontSize: "0.95rem",
            display: "-webkit-box",
            WebkitLineClamp: "4",
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            lineHeight: "1.5"
          }}>
            {article.description}
          </p>
        </div>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
          {/* FIXED: Injected an eye-catching vivid cyan for the source label text */}
          <span style={{ fontSize: "0.85rem", fontWeight: "bold", color: "#38bdf8" }}>
            📢 {article.source?.name}
          </span>
          <a href={article.url} target="_blank" rel="noreferrer" style={{
            background: "linear-gradient(to right, #2563eb, #1d4ed8)",
            color: "white",
            padding: "8px 18px",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "0.85rem",
            fontWeight: "bold",
            boxShadow: "0 4px 6px rgba(37,99,235,0.2)"
          }}>Read more</a>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
