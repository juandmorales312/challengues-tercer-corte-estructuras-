import React from "react";
import menuTree from "./data";
import SidebarMenu from "./components/SidebarMenu";

export default function App() {
  return (
    <div className="app-container">
      <SidebarMenu tree={menuTree} />
      <div className="content">
        <h2>Reto 15</h2>
        <p>Selecciona cualquier elemento del menú de la izquierda.</p>
      </div>
    </div>
  );
}