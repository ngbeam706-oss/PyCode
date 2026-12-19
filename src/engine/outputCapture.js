export function createOutputCapture(maxBytes = 100 * 1024) {
  let stdout = '';
  let stderr = '';
  let stdoutBytes = 0;
  let stderrBytes = 0;
  let truncated = false;

  const appendStdout = (chunk) => {
    const text = String(chunk ?? '');
    if (stdoutBytes >= maxBytes) {
      truncated = true;
      return;
    }
    const remaining = maxBytes - stdoutBytes;
    const slice = text.length > remaining ? text.slice(0, remaining) : text;
    if (text.length > remaining) truncated = true;
    stdout += slice;
    stdoutBytes += slice.length;
  };

  const appendStderr = (chunk) => {
    const text = String(chunk ?? '');
    if (stderrBytes >= maxBytes) {
      truncated = true;
      return;
    }
    const remaining = maxBytes - stderrBytes;
    const slice = text.length > remaining ? text.slice(0, remaining) : text;
    if (text.length > remaining) truncated = true;
    stderr += slice;
    stderrBytes += slice.length;
  };

  return {
    appendStdout,
    appendStderr,
    getResult: () => ({
      stdout: truncated ? `${stdout}\n... [Output truncated at ${Math.round(maxBytes / 1024)} KB limit]` : stdout,
      stderr,
      truncated,
    }),
  };
}
