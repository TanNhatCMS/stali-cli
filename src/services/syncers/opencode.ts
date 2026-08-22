import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { patchGenericJsonTool } from "./common";

export const OPENCODE_CONFIG_PATH = path.join(os.homedir(), ".opencode", "config.json");

export async function patchOpenCodeSettings(
  apiKey: string,
  model = "gpt-5.6-sol"
): Promise<SyncerResult> {
  return patchGenericJsonTool(
    "opencode",
    "OpenCode",
    OPENCODE_CONFIG_PATH,
    apiKey,
    model
  );
}
