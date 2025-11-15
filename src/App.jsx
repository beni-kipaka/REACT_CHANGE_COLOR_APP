import React, { useState } from "react";

function App() {
  const [bgColor, setBgColor] = useState("#ffffff");

  const changerCouleur = () => {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setBgColor(randomColor);
  };

  return (
    <div
      style={{
        backgroundColor: bgColor,
        height: "100vh",
        width: "100vw",            // S'assure que le div prend toute la largeur
        margin: 0,                  // Supprime les marges
        padding: 0,                 // Supprime les paddings
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transition: "background-color 0.4s ease",
      }}
    >
      <button
        onClick={changerCouleur}
        style={{
          padding: "15px 30px",
          fontSize: "20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: "#111",
          color: "#fff",
          outline: "none",
        }}
      >
        Changer la couleur
      </button>
    </div>
  );
}

export default App;
