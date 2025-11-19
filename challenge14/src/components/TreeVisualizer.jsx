import React from "react";
import Tree from "react-d3-tree";

const convertToD3 = (node) => {
  if (!node) return null;
  return {
    name: node.value.toString(),
    children: [convertToD3(node.left), convertToD3(node.right)].filter(Boolean),
  };
};

const TreeVisualizer = ({ tree }) => {
  const data = convertToD3(tree);
  return (
    <div id="treeWrapper" style={{ width: "100%", height: "90vh" }}>
      <Tree data={data} orientation="vertical" />
    </div>
  );
};

export default TreeVisualizer;