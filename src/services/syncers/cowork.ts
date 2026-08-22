import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { patchGenericJsonTool } from "./common";

export const COWORK_CONFIG_PATH = path.join(os.homedir(), ".cowork", "settings.json");

export async function patchCoworkSettings(
  apiKey: string,
  model = "gpt-5.6-sol"
): Promise<SyncerResult> {
  return patchGenericJsonTool(
    "cowork",
    "Cowork",
    COWORK_CONFIG_PATH,
    apiKey,
    model
  );
}
