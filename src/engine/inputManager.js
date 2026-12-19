/**
 * Normalizes pre-supplied input text into an array of lines for Python's stdin bridge.
 */
export function parseInputLines(inputText = '') {
  if (!inputText) return [];
  return String(inputText).replace(/\r\n/g, '\n').split('\n');
}

export function buildInputBridgePython(inputLines = []) {
  const serialized = JSON.stringify(inputLines);
  return `
import builtins as _pl_builtins
import json as _pl_json

_pl_input_lines = _pl_json.loads(${JSON.stringify(serialized)})
_pl_input_index = 0

def _pl_custom_input(prompt=""):
    global _pl_input_index
    if prompt:
        print(prompt, end="")
    if _pl_input_index >= len(_pl_input_lines):
        raise EOFError("EOF when reading a line (no more pre-supplied input lines)")
    val = _pl_input_lines[_pl_input_index]
    _pl_input_index += 1
    return val

_pl_builtins.input = _pl_custom_input
`;
}
