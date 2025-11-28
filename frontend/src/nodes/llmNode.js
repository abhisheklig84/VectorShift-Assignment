import { BaseNode } from "./BaseNode";
import { nodeConfigs } from "./configs";

export const LLMNode = (props) => (
  <BaseNode {...props} config={nodeConfigs.llm} />
);
