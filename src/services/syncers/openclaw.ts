import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { STALI_ANTHROPIC_BASE_URL } from "../../constants/api";
import { readJsonFile, writeJsonFile } from "../../utils/file";
import { createTimestampBackup } from "../../utils/backup";

export const OPENCLAW_CONFIG_PATH = path.join(os.homedir(), ".openclaw", "config.json");

export async function patchOpenClawSettings(
  apiKey: string,
  model = "claude-fable-5"
): Promise<SyncerResult> {
  const configPath = OPENCLAW_CONFIG_PATH;
  try {
    const backupPath = await createTimestampBackup(configPath);
    const data = (await readJsonFile(configPath)) || {};
    data.anthropic = {
      baseUrl: STALI_ANTHROPIC_BASE_URL,
      apiKey: apiKey.trim(),
      defaultModel: model,
    };
    await writeJsonFile(configPath, data);
    return {
      toolId: "openclaw",
      toolName: "OpenClaw",
      success: true,
      message: "Cấu hình OpenClaw thành công!",
      configPath,
      backupPath: backupPath || undefined,
    };
  } catch (e: any) {
    return {
      toolId: "openclaw",
      toolName: "OpenClaw",
      success: false,
      message: "Lỗi cấu hình OpenClaw",
      error: e?.message || String(e),
    };
  }
}
