import React, { useState } from "react";

function ContadorPalabras({ volver }) {
  const [texto, setTexto] = useState("");
  const [palabras, setPalabras] = useState(0);
  const [caracteres, setCaracteres] = useState(0);

  const manejarCambio = (e) => {
    const contenido = e.target.value;
    setTexto(contenido);

    // Contar palabras
    const palabrasArray = contenido.trim().split(/\s+/);
    const totalPalabras = contenido.trim() === "" ? 0 : palabrasArray.length;
    setPalabras(totalPalabras);

    // Contar caracteres sin espacios
    const totalCaracteres = contenido.replace(/\s+/g, "").length;
    setCaracteres(totalCaracteres);
  };

  return (
    <div>
      <h1>Contador de Palabras y Caracteres</h1>

      <textarea
        value={texto}
        onChange={manejarCambio}
        placeholder="Escribí algo..."
        style={{ width: "100%", height: "150px" }}
      />

      <p>Palabras: {palabras}</p>
      <p>Caracteres (sin espacios): {caracteres}</p>

      <br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default ContadorPalabras;