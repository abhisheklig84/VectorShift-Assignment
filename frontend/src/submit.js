import { useStore } from "./store";
import styles from "./styles/SubmitButton.module.scss";

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const handleSubmit = async () => {
    console.log(nodes, edges);
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(
          `Pipeline Summary:\n\n` +
            `Number of Nodes: ${data.num_nodes}\n` +
            `Number of Edges: ${data.num_edges}\n`
        );
      } else {
        alert("Error parsing pipeline.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Could not connect to backend.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <button type="button" onClick={handleSubmit} className={styles.button}>
        Submit Pipeline
      </button>
    </div>
  );
};
