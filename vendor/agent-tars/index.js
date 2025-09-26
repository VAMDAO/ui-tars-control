export async function remoteComputerOperator(opts) {
  console.log("[shim:agent-tars] remoteComputerOperator", opts);
  // emulate a result you'd use in logs
  return { ok: true, result: "remote-op-simulated", opts };
}
export async function hybridBrowserAgent(opts) {
  console.log("[shim:agent-tars] hybridBrowserAgent", opts);
  return { ok: true, result: "browser-agent-simulated", opts };
}
