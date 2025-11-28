import { BaseNode } from "./BaseNode";
import { nodeConfigs } from "./configs";

export const MathNode = (props) => (
  <BaseNode {...props} config={nodeConfigs.math} />
);
export const ConditionNode = (props) => (
  <BaseNode {...props} config={nodeConfigs.condition} />
);
export const DelayNode = (props) => (
  <BaseNode {...props} config={nodeConfigs.delay} />
);
export const ApiNode = (props) => (
  <BaseNode {...props} config={nodeConfigs.api} />
);
export const LogNode = (props) => (
  <BaseNode {...props} config={nodeConfigs.log} />
);
