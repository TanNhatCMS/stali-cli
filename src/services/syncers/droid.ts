import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { patchGenericJsonTool } from "./common";

export const DROID_CONFIG_PATH = path.join(os.homedir(), ".droid", "config.json");

export async function patchDroidSettings(
  apiKey: string,
  model = "claude-fable-5"
): Promise<SyncerResult> {
  return patchGenericJsonTool(
    "droid",
    "Droid CLI",
    DROID_CONFIG_PATH,
    apiKey,
    model
  );
}
