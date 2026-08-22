import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { patchGenericTomlTool } from "./common";

export const JCODE_CONFIG_PATH = path.join(os.homedir(), ".jcode", "config.toml");

export async function patchJcodeSettings(
  apiKey: string,
  model = "claude-opus-5"
): Promise<SyncerResult> {
  return patchGenericTomlTool(
    "jcode",
    "jcode",
    JCODE_CONFIG_PATH,
    apiKey,
    model
  );
}
