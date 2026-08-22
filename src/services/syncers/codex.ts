import path from "path";
import os from "os";
import { SyncerResult } from "../../types";
import { STALI_OPENAI_BASE_URL } from "../../constants/api";
import { readTomlFile, writeTomlFile, readJsonFile, writeJsonFile, ensureParentDir } from "../../utils/file";
import { createTimestampBackup } from "../../utils/backup";

export const CODEX_DIR = path.join(os.homedir(), ".codex");
export const CODEX_CONFIG_PATH = path.join(CODEX_DIR, "config.toml");
export const CODEX_AUTH_PATH = path.join(CODEX_DIR, "auth.json");

export async function patchCodexSettings(
  apiKey: string,
  model = "req/gpt-5.6-sol"
): Promise<SyncerResult> {
  try {
    // 1. Backup config.toml and auth.json
    const backupPath = await createTimestampBackup(CODEX_CONFIG_PATH);
    await createTimestampBackup(CODEX_AUTH_PATH);

    // 2. Read existing TOML or create new
    const parsed = (await readTomlFile(CODEX_CONFIG_PATH)) || {};

    // 3. Update fields matching 9router pattern
    parsed.model = model;
    parsed.model_provider = "stali";

    if (!parsed.model_providers) parsed.model_providers = {};
    parsed.model_providers.stali = {
      name: "Stali API",
      base_url: STALI_OPENAI_BASE_URL,
      wire_api: "responses",
    };

    if (!parsed.agents) parsed.agents = {};
    parsed.agents.subagent = {
      model: model,
    };

    // 4. Write config.toml
    await ensureParentDir(CODEX_CONFIG_PATH);
    await writeTomlFile(CODEX_CONFIG_PATH, parsed);

    // 5. Update auth.json
    const authData = (await readJsonFile(CODEX_AUTH_PATH)) || {};
    authData.OPENAI_API_KEY = apiKey.trim();
    authData.auth_mode = "apikey";
    await writeJsonFile(CODEX_AUTH_PATH, authData);

    return {
      toolId: "codex",
      toolName: "Codex CLI",
      success: true,
      message: "Cấu hình Codex CLI thành công!",
      configPath: CODEX_CONFIG_PATH,
      backupPath: backupPath || undefined,
    };
  } catch (error: any) {
    return {
      toolId: "codex",
      toolName: "Codex CLI",
      success: false,
      message: "Lỗi khi cấu hình Codex CLI",
      error: error?.message || String(error),
    };
  }
}
