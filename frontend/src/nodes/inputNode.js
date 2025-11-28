import { BaseNode } from "./BaseNode";
import { nodeConfigs } from "./configs";

export const InputNode = (props) => (
  <BaseNode {...props} config={nodeConfigs.input} />
);
