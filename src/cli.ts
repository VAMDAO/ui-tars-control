#!/usr/bin/env node
import fs from "fs";

// Load .env (if present)
try {
  for (const l of fs.readFileSync(".env","utf8").split(/\r?\n/)) {
    if (!l || l.startsWith("#")) continue;
    const [k, ...v] = l.split("=");
    process.env[k] = v.join("=");
  }
} catch {}

import { runRemote } from "./remote-operator.js";
import { guiDomSync } from "./browser-agent.js";

const [, , cmd = "remote", arg1 = process.env.ORBIS_HOST || "ubuntu-host"] = process.argv;

(async () => {
  try {
    if (cmd === "remote") {
      await runRemote(arg1);
    } else if (cmd === "browser") {
      await guiDomSync();
    } else {
      console.error("Usage: ui-tars [remote <host>|browser]");
      process.exit(1);
    }
  } catch (e) {
    console.error("[SR-113] Failure:", e);
    process.exit(2);
  }
})();
