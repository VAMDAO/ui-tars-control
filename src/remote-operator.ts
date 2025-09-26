import { checkMail } from "./controls.js";
export async function runRemote(target: string) {
  return await checkMail(target, "check-mail");
}
