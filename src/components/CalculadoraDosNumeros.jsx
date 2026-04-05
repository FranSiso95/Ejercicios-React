import React, { useState } from "react";

function CalculadoraDosNumeros({ volver }) {
  const [num1, setNum1] = useState(""); 
  const [num2, setNum2] = useState(""); 
  const [resultado, setResultado] = useState(""); 

  const sumar = () => setResultado(Number(num1) + Number(num2));
  const restar = () => setResultado(Number(num1) - Number(num2));
  const multiplicar = () => setResultado(Number(num1) * Number(num2));
  const dividir = () => {
    if (Number(num2) === 0) {
      setResultado("No se puede dividir por cero");
    } else {
      setResultado(Number(num1) / Number(num2));
    }
  };

  return (
    <div>
      <h1>Calculadora de Dos Números</h1>

      <input
        type="number"
        placeholder="Número 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        placeholder="Número 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={sumar}>Sumar</button>
        <button onClick={restar}>Restar</button>
        <button onClick={multiplicar}>Multiplicar</button>
        <button onClick={dividir}>Dividir</button>
      </div>

      <p style={{ marginTop: "10px" }}>Resultado: {resultado}</p>

      <br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default CalculadoraDosNumeros;