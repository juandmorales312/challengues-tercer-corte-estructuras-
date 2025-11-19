import s from './App.module.scss'
import Toolbar from './components/Toolbar.jsx'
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
    <div className={s.app}>
      <header className={s.header}><h2 className={s.title}>🌳 Binary Tree Visualization</h2></header>
      <div className={s.panel}>
        <Toolbar onCenter={() => window.dispatchEvent(new Event("ch17-center"))}
                 onFit={() => window.dispatchEvent(new Event("ch17-fit"))}
                 onZoomIn={() => window.dispatchEvent(new Event("ch17-zoom-in"))}
                 onZoomOut={() => window.dispatchEvent(new Event("ch17-zoom-out"))} /><TreeVisualizer tree={tree.root} /></div>
    </div>
  );
};

export default App;