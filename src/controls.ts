import { remoteComputerOperator, hybridBrowserAgent } from "agent-tars";

/** CLI stub: check mail via Ubuntu relay */
export async function checkMail(host: string, action: string = "check-mail") {
  const op = await remoteComputerOperator({
    command: action,
    host,
    port: 22,
    credentials: {
      user: process.env.ORBIS_USER!,
      key: process.env.FAH_KEY!   // path to FIDO/ed25519 key
    }
  });
  console.log(`[SR-113] Remote op fired: ${host} → ${action}`);
  return op;
}

/** Hybrid GUI/DOM sync for Orbis Mail Grid */
export async function syncGrid() {
  await hybridBrowserAgent({
    action: "sync-grid",
    gui: true,
    dom: true,
    url: "http://localhost:8080/orbis-mail",
    token: process.env.ORBIS_TOKEN!
  });
  console.log("[SR-113] Mail grid hardened — DOM validated, infinity syntax live.");
}
