import React, { useState, useEffect } from "react";

function ListaTareas({ volver }) {
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [tareas, setTareas] = useState(() => {
    // Cargar tareas del localStorage al iniciar
    const guardadas = localStorage.getItem("tareas");
    return guardadas ? JSON.parse(guardadas) : [];
  });

  // Guardar tareas en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return;

    setTareas([...tareas, { texto: nuevaTarea, completada: false }]);
    setNuevaTarea("");
  };

  const toggleCompletada = (index) => {
    const nuevas = [...tareas];
    nuevas[index].completada = !nuevas[index].completada;
    setTareas(nuevas);
  };

  const limpiarCompletadas = () => {
    setTareas(tareas.filter((t) => !t.completada));
  };

  return (
    <div>
      <h1>Lista de Tareas</h1>

      <input
        type="text"
        placeholder="Nueva tarea"
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />
      <button onClick={agregarTarea}>Agregar</button>
      <button onClick={limpiarCompletadas}>Limpiar completadas</button>

      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={() => toggleCompletada(index)}
            />{" "}
            {tarea.texto}
          </li>
        ))}
      </ul>

      <br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default ListaTareas;