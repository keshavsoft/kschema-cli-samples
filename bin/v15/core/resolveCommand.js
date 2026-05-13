import generateSamples from "../commands/generateSamples.js";

// resolveCommand.js
const map = {
    "generate-samples": generateSamples
};

export default function resolveCommand(cmd) {
    return map[cmd] || null;
};