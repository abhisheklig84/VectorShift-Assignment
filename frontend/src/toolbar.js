import styles from "./styles/PipelineToolbar.module.scss";
import { SubmitButton } from "./submit";

export const PipelineToolbar = () => {
  const NODE_LIST = [
    { type: "customInput", label: "Input" },
    { type: "llm", label: "LLM" },
    { type: "customOutput", label: "Output" },
    { type: "text", label: "Text" },
    { type: "math", label: "Math" },
    { type: "condition", label: "Condition" },
    { type: "delay", label: "Delay" },
    { type: "api", label: "API" },
    { type: "log", label: "Log" },
  ];

  return (
    <div className={styles.toolbar}>
      <div className={styles.topSection}>
        {NODE_LIST.map((node) => (
          <div
            key={node.type}
            className={styles.nodeButton}
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData(
                "application/reactflow",
                JSON.stringify({ nodeType: node.type })
              )
            }
          >
            {node.label}
          </div>
        ))}
      </div>

      <SubmitButton />
    </div>
  );
};
