import React, { useEffect } from "react";
import { BinaryTree } from "./components/BinaryTree";
import { numbers } from "./data";
import TreeVisualizer from "./components/TreeVisualizer";

const App = () => {
  const tree = new BinaryTree();
  numbers.forEach((num) => tree.insert(num));

  useEffect(() => {
    console.log("🔹 InOrder:", tree.inorder());
    console.log("🔹 PreOrder:", tree.preorder());
    console.log("🔹 PostOrder:", tree.postorder());
    console.log("🔍 Contains 15?", tree.contains(15));
    console.log("🔍 Contains 30?", tree.contains(30));
  }, []);

  return (
    <div style={{ width: "100%", height: "100vh", background: "#f8f9fa" }}>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>🌳 Binary Tree Visualization</h2>
      <TreeVisualizer tree={tree.root} />
    </div>
  );
};

export default App;