import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";

import styles from "./styles/App.module.scss";

function App() {
  return (
    <div className={styles.appLayout}>
      <div>
        <PipelineToolbar />
      </div>
      <PipelineUI />
    </div>
  );
}

export default App;
