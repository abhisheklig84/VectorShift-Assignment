import { BaseNode } from "./BaseNode";
import { nodeConfigs } from "./configs";

export const OutputNode = (props) => (
  <BaseNode {...props} config={nodeConfigs.output} />
);
