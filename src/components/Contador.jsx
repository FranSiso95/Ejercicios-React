import React, { useState } from "react";

function Contador({ volver }) {
  const [clics, setClics] = useState(0);

  return (
    <div>
      <h1>Contador de clics</h1>
      <p>Clics: {clics}</p>
      <button onClick={() => setClics(clics + 1)}>¡Haz clic!</button>
      <br /><br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default Contador;