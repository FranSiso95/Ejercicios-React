import React, { useState } from "react";
import Cambiador from "./components/Cambiador.jsx";
import Contador from "./components/Contador.jsx";
import ListaDinamica from "./components/ListaDinamica.jsx";
import FiltroBusqueda from "./components/FiltroBusqueda.jsx";
import CalculadoraDosNumeros from "./components/CalculadoraDosNumeros.jsx";
import Temporizador from "./components/Temporizador.jsx";
import GeneradorContraseña from "./components/GeneradorContraseña.jsx";
import ContadorPalabras from "./components/ContadorPalabras.jsx";
import ListaTareas from "./components/ListaTareas.jsx";


const COLOR_INICIAL = "#f0f8ff"; // color de fondo inicial

function App() {
  const [pantalla, setPantalla] = useState("menu"); // pantalla inicial
  const [fondo, setFondo] = useState(COLOR_INICIAL); // fondo global
  const botonEstilo = { padding: "8px 12px", marginRight: "8px", cursor: "pointer" }

  // función para volver al menú y resetear color
  const volverAlMenu = () => {
    setPantalla("menu");
    setFondo(COLOR_INICIAL);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: fondo, padding: "20px" }}>
      <h1>Mis Ejercicios React</h1>

      {/* Menú inicial */}
      
      {pantalla === "menu" && (
        <div>
          <h2>Seleccioná un ejercicio:</h2>
          <ul style={{ listStyle: "none", padding: "10px" }}>
            
            <li style={{ marginBottom: "10px" }}>
              <button style={botonEstilo} onClick={() => setPantalla("Cambiador")}>Cambiador</button>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <button style={botonEstilo}  onClick={() => setPantalla("Contador")}>Contador</button>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <button style={botonEstilo} onClick={() => setPantalla("ListaDinamica")}>Lista Dinámica</button>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <button style={botonEstilo} onClick={() => setPantalla("FiltroBusqueda")}>Filtro de Búsqueda</button>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <button style={botonEstilo}  onClick={() => setPantalla("CalculadoraDosNumeros")}>Calculadora Dos Números</button>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <button style={botonEstilo} onClick={() => setPantalla("Temporizador")}>Temporizador</button>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <button style={botonEstilo} onClick={() => setPantalla("GeneradorContraseña")}>Generador de Contraseña</button>
            </li>
            <li style={{ marginBottom: "10px" }}  >
              <button style={botonEstilo} onClick={() => setPantalla("ContadorPalabras")}>Contador de Palabras y Caracteres</button>
            </li>
            <li style={{ marginBottom: "10px" }}  >
              <button style={botonEstilo}  onClick={() => setPantalla("ListaTareas")}>Lista de Tareas</button>
            </li>
          </ul>
        </div>
      )}

      {/* Componentes */}
      {pantalla === "Cambiador" && <Cambiador setFondo={setFondo} volver={volverAlMenu} />}
      {pantalla === "Contador" && <Contador volver={volverAlMenu} />}
      {pantalla === "ListaDinamica" && <ListaDinamica volver={volverAlMenu} />}
      {pantalla === "FiltroBusqueda" && <FiltroBusqueda volver={volverAlMenu} />}
      {pantalla === "CalculadoraDosNumeros" && <CalculadoraDosNumeros volver={volverAlMenu} />}
      {pantalla === "Temporizador" && <Temporizador volver={volverAlMenu} />}
      {pantalla === "GeneradorContraseña" && <GeneradorContraseña volver={volverAlMenu} />}
      {pantalla === "ContadorPalabras" && <ContadorPalabras volver={volverAlMenu} />}
      {pantalla === "ListaTareas" && <ListaTareas volver={volverAlMenu} />}
    </div>
  );
}

export default App;