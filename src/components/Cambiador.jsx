import React from "react";

function Cambiador({ setFondo, volver }) {
  // Función para generar un color hexadecimal aleatorio
  const colorAleatorio = () => {
    const letras = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letras[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const cambiarColor = () => {
    setFondo(colorAleatorio());
  };

  return (
    <div>
      <h1>Cambiador de Fondo Aleatorio</h1>
      <button onClick={cambiarColor}>Cambiar color de fondo</button>
      <br /><br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default Cambiador;