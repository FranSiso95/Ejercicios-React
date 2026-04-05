import React, { useState, useEffect, useRef } from "react";

function Temporizador({ volver }) {
  const [segundos, setSegundos] = useState(0);
  const [minutos, setMinutos] = useState(0);
  const [horas, setHoras] = useState(0);
  const intervalo = useRef(null);

  // Formatea el tiempo como "HH:MM:SS"
  const tiempoFormateado = 
    String(horas).padStart(2, "0") + ":" +
    String(minutos).padStart(2, "0") + ":" +
    String(segundos).padStart(2, "0");

  // Función que incrementa el tiempo
  const actualizarTiempo = () => {
    setSegundos((prev) => {
      if (prev + 1 === 60) {
        setMinutos((m) => {
          if (m + 1 === 60) {
            setHoras((h) => h + 1);
            return 0;
          }
          return m + 1;
        });
        return 0;
      }
      return prev + 1;
    });
  };

  // Iniciar el temporizador
  const iniciar = () => {
    if (intervalo.current === null) {
      intervalo.current = setInterval(actualizarTiempo, 1000);
    }
  };

  // Pausar el temporizador
  const pausar = () => {
    clearInterval(intervalo.current);
    intervalo.current = null;
  };

  // Reiniciar el temporizador
  const reiniciar = () => {
    pausar();
    setSegundos(0);
    setMinutos(0);
    setHoras(0);
  };

  // Limpiar el intervalo al desmontar el componente
  useEffect(() => {
    return () => clearInterval(intervalo.current);
  }, []);

  return (
    <div>
      <h1>Temporizador</h1>
      <div style={{ fontSize: "24px", marginBottom: "10px" }}>{tiempoFormateado}</div>

      <button onClick={iniciar}>Iniciar</button>
      <button onClick={pausar}>Pausar</button>
      <button onClick={reiniciar}>Reiniciar</button>

      <br /><br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default Temporizador;