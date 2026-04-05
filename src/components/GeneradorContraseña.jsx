import React, { useState } from "react";

function GeneradorContraseña({ volver }) {
  const [longitud, setLongitud] = useState(""); 
  const [contraseña, setContraseña] = useState(""); 
  const [error, setError] = useState(""); 

  const generarContraseña = (long) => {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=';
    let resultado = '';
    for (let i = 0; i < long; i++) {
      const indice = Math.floor(Math.random() * caracteres.length);
      resultado += caracteres.charAt(indice);
    }
    return resultado;
  };

  const manejarGenerar = () => {
    const lon = parseInt(longitud);
    if (isNaN(lon) || lon <= 0) {
      setError("Por favor, ingrese una longitud válida.");
      setContraseña("");
      return;
    }
    if (lon < 4) {
      setError("La contraseña debe tener al menos 4 caracteres.");
      setContraseña("");
      return;
    }

    setError("");
    setContraseña(generarContraseña(lon));
  };

  return (
    <div>
      <h1>Generador de Contraseña</h1>

      <input
        type="number"
        placeholder="Longitud de la contraseña"
        value={longitud}
        onChange={(e) => setLongitud(e.target.value)}
      />
      <button onClick={manejarGenerar}>Generar</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {contraseña && <p>Contraseña: {contraseña}</p>}

      <br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default GeneradorContraseña;