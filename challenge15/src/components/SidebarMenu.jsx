import React from "react";
import MenuItem from "./MenuItem";

const SidebarMenu = ({ tree }) => {
  return (
    <div className="sidebar">
      <h2>📂 Menú</h2>
      <MenuItem node={tree.root} />
    </div>
  );
};

export default SidebarMenu;