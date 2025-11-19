import React, { useState } from "react";
const MenuItem = ({ node }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="menu-item">
      <div className="menu-title" onClick={() => setOpen(!open)}>
        {node.children.length > 0 && <span>{open ? "▼" : "▶"}</span>}
        <a href={node.link}>{node.title}</a>
      </div>
      {open && node.children.length > 0 && (
        <div className="submenu">
          {node.children.map((child, i) => (
            <MenuItem key={i} node={child} />
          ))}
        </div>
      )}
    </div>
  );
};
export default MenuItem;