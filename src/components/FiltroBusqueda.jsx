import React, { useState } from "react";

function FiltroBusqueda({ volver }) {
  // Lista inicial (puedes prellenarla o dejar vacía)
  const [items, setItems] = useState([
    "Arándano",
    "Frambuesa",
    "Fresa",
    "Grosella espinosa",
    "Grosella negra",
    "Grosella roja",
    "Zarzamora",
    "Limón",
    "Mandarina",
    "Naranja",
    "Pomelo",
    "Melón",
    "Sandía",
    "Aguacate",
    "Carambola",
    "Chirimoya",
    "Coco",
    "Dátil",
    "Fruta de la pasión",
    "Kiwi",
    "Litchi",
    "Mango",
    "Papaya",
    "Piña",
    "Plátano",
    "Albaricoque",
    "Cereza",
    "Ciruela",
    "Higo",
    "Kaki",
    "Manzana",
    "Melocotón",
    "Nectarina",
    "Níspero",
    "Pera",
    "Uva",
    "Almendra",
    "Avellana",
    "Cacahuete",
    "Castaña",
    "Nuez",
    "Pacana, Nuez Pecán",
    "Pistacho",
  ]);

  const [texto, setTexto] = useState(""); // valor del input de filtro

  // Filtrar items según el texto ingresado
  const itemsFiltrados = items.filter((item) =>
    item.toLowerCase().includes(texto.toLowerCase())
  );

  return (
    <div>
      <h1>Filtro de Búsqueda</h1>

      <input
        type="text"
        placeholder="Buscar..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <ul>
        {itemsFiltrados.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <br />
      <button onClick={volver}>Volver al menú</button>
    </div>
  );
}

export default FiltroBusqueda;