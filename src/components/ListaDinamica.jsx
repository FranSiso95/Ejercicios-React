import React, { useState } from "react";

function ListaDinamica({ volver }) {
  const [items, setItems] = useState([]); // lista de elementos
  const [texto, setTexto] = useState(""); // input

  // Agregar un item a la lista
  const agregarItem = () => {
    if (texto.trim() === "") return; // no agregar vacío
    setItems([...items, texto]); // agrega al array
    setTexto(""); // limpia input
  };

  // Eliminar un item por índice
  const eliminarItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Lista Dinámica</h1>
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribí algo"
      />
      <button onClick={agregarItem}>Agregar</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}{" "}
            <button onClick={() => eliminarItem(index)}>Eliminar</button>
          </li>
        ))}
      </ul>

      <br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default ListaDinamica;