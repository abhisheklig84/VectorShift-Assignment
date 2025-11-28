import styles from "../styles/BaseNode.module.scss";
import { Handle, Position } from "reactflow";
import { useState } from "react";

export const BaseNode = ({ id, data, config }) => {
  const [formValues, setFormValues] = useState(
    config.fields?.reduce((acc, f) => {
      acc[f.name] = data?.[f.name] || f.defaultValue || "";
      return acc;
    }, {}) || {}
  );

  const handleChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.node}>
      <div className={styles.title}>{config.title}</div>
      {config.fields?.map((f) => (
        <label key={f.name}>
          {f.label}
          {f.type === "select" ? (
            <select
              value={formValues[f.name]}
              onChange={(e) => handleChange(f.name, e.target.value)}
            >
              {f.options.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          ) : (
            <input
              type={f.type}
              value={formValues[f.name]}
              onChange={(e) => handleChange(f.name, e.target.value)}
            />
          )}
        </label>
      ))}
      {config.handles?.map((h) => (
        <Handle
          key={h.id}
          type={h.type}
          position={Position[h.position]}
          id={`${id}-${h.id}`}
          style={h.style || {}}
        />
      ))}
    </div>
  );
};
