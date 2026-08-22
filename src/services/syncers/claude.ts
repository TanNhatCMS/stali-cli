import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { STALI_ANTHROPIC_BASE_URL } from "../../constants/api";
import { readJsonFile, writeJsonFile, ensureParentDir } from "../../utils/file";
import { createTimestampBackup } from "../../utils/backup";

export const CLAUDE_SETTINGS_PATH = path.join(
  os.homedir(),
  ".claude",
  "settings.json"
);

export async function patchClaudeSettings(
  apiKey: string,
  model?: string
): Promise<SyncerResult> {
  const settingsPath = CLAUDE_SETTINGS_PATH;

  try {
    // 1. Create backup with timestamp if file exists
    const backupPath = await createTimestampBackup(settingsPath);

    // 2. Read existing settings
    const existing = (await readJsonFile(settingsPath)) || {};

    // 3. Prepare env block
    const env = { ...(existing.env || {}) };
    env.ANTHROPIC_BASE_URL = STALI_ANTHROPIC_BASE_URL;
    env.ANTHROPIC_AUTH_TOKEN = apiKey.trim();

    // Clean conflicting ANTHROPIC_API_KEY
    delete env.ANTHROPIC_API_KEY;

    if (model) {
      env.ANTHROPIC_DEFAULT_SONNET_MODEL = model;
      env.ANTHROPIC_DEFAULT_OPUS_MODEL = model;
    }

    const updated = {
      ...existing,
      hasCompletedOnboarding: true,
      env,
    };

    // 4. Write back
    await ensureParentDir(settingsPath);
    await writeJsonFile(settingsPath, updated);

    return {
      toolId: "claude",
      toolName: "Claude Code",
      success: true,
      message: "Cấu hình Claude Code thành công!",
      configPath: settingsPath,
      backupPath: backupPath || undefined,
    };
  } catch (error: any) {
    return {
      toolId: "claude",
      toolName: "Claude Code",
      success: false,
      message: "Lỗi khi cấu hình Claude Code",
      error: error?.message || String(error),
    };
  }
}
