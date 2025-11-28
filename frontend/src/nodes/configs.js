export const nodeConfigs = {
  input: {
    title: "Input",
    fields: [
      {
        name: "inputName",
        label: "Name",
        type: "text",
        defaultValue: "input_",
      },
      {
        name: "inputType",
        label: "Type",
        type: "select",
        options: ["Text", "File"],
      },
    ],
    handles: [{ id: "value", type: "source", position: "Right" }],
  },

  output: {
    title: "Output",
    fields: [
      {
        name: "outputName",
        label: "Name",
        type: "text",
        defaultValue: "output_",
      },
      {
        name: "outputType",
        label: "Type",
        type: "select",
        options: ["Text", "Image"],
      },
    ],
    handles: [{ id: "value", type: "target", position: "Left" }],
  },

  text: {
    title: "Text",
    fields: [
      { name: "text", label: "Text", type: "text", defaultValue: "{{input}}" },
    ],
    handles: [{ id: "output", type: "source", position: "Right" }],
  },

  llm: {
    title: "LLM",
    fields: [
      {
        name: "description",
        label: "Description",
        type: "text",
        defaultValue: "This is a LLM.",
      },
    ],
    handles: [
      { id: "system", type: "target", position: "Left", style: { top: "33%" } },
      { id: "prompt", type: "target", position: "Left", style: { top: "66%" } },
      { id: "response", type: "source", position: "Right" },
    ],
  },

  math: {
    title: "Math Node",
    fields: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        options: ["Add", "Subtract", "Multiply", "Divide"],
      },
      { name: "value", label: "Value", type: "text", defaultValue: "0" },
    ],
    handles: [
      { id: "inputA", type: "target", position: "Left", style: { top: "40%" } },
      { id: "inputB", type: "target", position: "Left", style: { top: "60%" } },
      { id: "result", type: "source", position: "Right" },
    ],
  },

  condition: {
    title: "Condition Node",
    fields: [
      {
        name: "condition",
        label: "Condition",
        type: "text",
        defaultValue: "x > 0",
      },
    ],
    handles: [
      { id: "input", type: "target", position: "Left" },
      { id: "true", type: "source", position: "Right", style: { top: "40%" } },
      { id: "false", type: "source", position: "Right", style: { top: "70%" } },
    ],
  },

  delay: {
    title: "Delay Node",
    fields: [
      {
        name: "delayMs",
        label: "Delay (ms)",
        type: "text",
        defaultValue: "1000",
      },
    ],
    handles: [
      { id: "input", type: "target", position: "Left" },
      { id: "output", type: "source", position: "Right" },
    ],
  },

  api: {
    title: "API Request",
    fields: [
      {
        name: "url",
        label: "URL",
        type: "text",
        defaultValue: "https://api.example.com",
      },
      {
        name: "method",
        label: "Method",
        type: "select",
        options: ["GET", "POST"],
      },
    ],
    handles: [
      { id: "trigger", type: "target", position: "Left" },
      { id: "response", type: "source", position: "Right" },
    ],
  },

  log: {
    title: "Log Node",
    fields: [
      {
        name: "message",
        label: "Message",
        type: "text",
        defaultValue: "Log this message",
      },
    ],
    handles: [
      { id: "input", type: "target", position: "Left" },
      { id: "output", type: "source", position: "Right" },
    ],
  },
};
