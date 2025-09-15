import React, { useState } from "react";

function Color() {
  const [color, setColor] = useState("#FFFFFF");

  function handleColor(e) {
    setColor(e.target.value);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f4f4",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          backgroundColor: "#fff",
          textAlign: "center",
          width: "300px",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>🎨 Color Picker</h2>
        <div
          style={{
            height: "120px",
            borderRadius: "8px",
            backgroundColor: color,
            border: "1px solid #ccc",
            marginBottom: "15px",
          }}
        ></div>
        <input
          type="color"
          value={color}
          onChange={handleColor}
          style={{
            width: "20%",
            height: "50px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        />
        <p style={{ marginTop: "12px", fontWeight: "bold", color: "#333" }}>
          Selected Color: <span style={{ color }}>{color}</span>
        </p>
      </div>
    </div>
  );
}

export default Color;
