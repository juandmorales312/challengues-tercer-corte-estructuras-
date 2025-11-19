import React, { useEffect, useRef, useState, useMemo } from "react";
import Tree from "react-d3-tree";
import s from "../App.module.scss";

const convertToD3 = (node) => {
  if (!node) return null;
  return {
    name: node.value.toString(),
    attributes: { value: node.value },
    children: [convertToD3(node.left), convertToD3(node.right)].filter(Boolean),
  };
};

const TreeVisualizer = ({ tree }) => {
  const data = convertToD3(tree);
  const wrapRef = useRef(null);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(0.8);

  const depthColors = ["#a78bfa", "#55b6ff", "#42d392", "#ffcc00", "#f472b6"];

  useEffect(() => {
    if (!wrapRef.current) return;
    const { width } = wrapRef.current.getBoundingClientRect();
    setTranslate({ x: width / 2, y: 100 });
  }, []);

  useEffect(() => {
    const onCenter = () => {
      if (!wrapRef.current) return;
      const { width } = wrapRef.current.getBoundingClientRect();
      setTranslate({ x: width / 2, y: 100 });
    };
    const onFit = () => setZoom(0.8);
    const onZoomIn = () => setZoom((z) => Math.min(2, z + 0.1));
    const onZoomOut = () => setZoom((z) => Math.max(0.5, z - 0.1));

    window.addEventListener("ch17-center", onCenter);
    window.addEventListener("ch17-fit", onFit);
    window.addEventListener("ch17-zoom-in", onZoomIn);
    window.addEventListener("ch17-zoom-out", onZoomOut);
    return () => {
      window.removeEventListener("ch17-center", onCenter);
      window.removeEventListener("ch17-fit", onFit);
      window.removeEventListener("ch17-zoom-in", onZoomIn);
      window.removeEventListener("ch17-zoom-out", onZoomOut);
    };
  }, []);

  const renderCustomNodeElement = useMemo(
    () => (rd3) => {
      const { nodeDatum, hierarchyPointNode } = rd3;
      const depth = hierarchyPointNode.depth ?? 0;
      const color = depthColors[depth % depthColors.length];
      return (
        <g>
          <circle r={16} fill={color} stroke="rgba(255,255,255,.6)" />
          <text dy={-22} textAnchor="middle" fill="#e6efff" style={{ fontWeight: 700 }}>
            {nodeDatum.name}
          </text>
          {nodeDatum.attributes?.value && (
            <text dy={6} textAnchor="middle" fill="#0b1220" style={{ fontWeight: 800 }}>
              {nodeDatum.attributes.value}
            </text>
          )}
        </g>
      );
    },
    []
  );

  return (
    <div id="treeWrapper" ref={wrapRef} className={s.treeWrap}>
      <Tree
        data={data}
        orientation="vertical"
        translate={translate}
        zoom={zoom}
        scaleExtent={{ min: 0.5, max: 2 }}
        separation={{ siblings: 1.2, nonSiblings: 1.4 }}
        nodeSize={{ x: 220, y: 120 }}
        pathFunc="step"
        renderCustomNodeElement={renderCustomNodeElement}
      />
    </div>
  );
};

export default TreeVisualizer;