import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { patchGenericTomlTool } from "./common";

export const GROK_CONFIG_PATH = path.join(os.homedir(), ".grok", "config.toml");

export async function patchGrokSettings(
  apiKey: string,
  model = "grok-4.6"
): Promise<SyncerResult> {
  return patchGenericTomlTool(
    "grok-build",
    "Grok Build",
    GROK_CONFIG_PATH,
    apiKey,
    model
  );
}
