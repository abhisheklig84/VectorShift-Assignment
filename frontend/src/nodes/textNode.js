import { useEffect, useState, useRef } from "react";
import { Handle, Position } from "reactflow";
import { useStore } from "../store";

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [variables, setVariables] = useState([]);
  const [size, setSize] = useState({ width: 180, height: 80 });
  const textareaRef = useRef(null);

  const variableRegex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

  const handleChange = (e) => {
    const value = e.target.value;
    updateNodeField(id, "text", value);

    const matches = [...value.matchAll(variableRegex)].map((m) => m[1]);
    setVariables([...new Set(matches)]);
    resizeNode();
  };

  const resizeNode = () => {
    const el = textareaRef.current;
    if (el) {
      // Reset to measure exact size
      el.style.height = "auto";
      el.style.width = "auto";

      const scrollHeight = el.scrollHeight;
      const scrollWidth = el.scrollWidth;

      const width = Math.min(Math.max(scrollWidth + 30, 180), 420);
      const height = Math.min(Math.max(scrollHeight + 20, 80), 300);

      // Sync node container size with textarea
      setSize({ width, height });
    }
  };

  useEffect(() => {
    resizeNode();
    if (data.text) {
      const matches = [...data.text.matchAll(variableRegex)].map((m) => m[1]);
      setVariables([...new Set(matches)]);
    }
  }, [data.text]);

  return (
    <div
      style={{
        background: "#1C2536",
        color: "#fff",
        borderRadius: 8,
        padding: 10,
        width: size.width,
        height: size.height,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        boxShadow: "0 0 8px rgba(0,0,0,0.3)",
        transition: "width 0.2s, height 0.2s",
      }}
    >
      <strong style={{ marginBottom: 6 }}>Text Node</strong>

      <textarea
        ref={textareaRef}
        name="text"
        value={data.text || ""}
        onChange={handleChange}
        placeholder="Type text here (e.g. Hello {{user}})"
        style={{
          flex: 1,
          background: "transparent",
          border: "1px solid #333",
          borderRadius: 6,
          color: "white",
          resize: "none",
          outline: "none",
          padding: 6,
          fontSize: 13,
          fontFamily: "monospace",
          overflow: "hidden",
          width: "100%",
          height: "100%",
        }}
      />

      <Handle
        type="source"
        position={Position.Right}
        id="text-output"
        style={{ background: "#00BFFF" }}
      />

      {variables.map((variable, idx) => (
        <div
          key={variable}
          style={{
            position: "absolute",
            left: -65,
            top: 45 + idx * 20,
            display: "flex",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "0.7rem", color: "#ccc", marginRight: 4 }}>
            {variable}
          </span>
          <Handle
            type="target"
            position={Position.Left}
            id={`var-${variable}`}
            style={{ background: "#ffb347", left: 60 }}
          />
        </div>
      ))}
    </div>
  );
};
