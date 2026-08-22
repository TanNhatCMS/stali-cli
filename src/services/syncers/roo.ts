import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { patchGenericJsonTool } from "./common";

export const ROO_CONFIG_PATH = path.join(os.homedir(), ".vscode", "roo_settings.json");

export async function patchRooSettings(
  apiKey: string,
  model = "claude-fable-5"
): Promise<SyncerResult> {
  return patchGenericJsonTool(
    "roo",
    "Roo Code (VS Code)",
    ROO_CONFIG_PATH,
    apiKey,
    model
  );
}
