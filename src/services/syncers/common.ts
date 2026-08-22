import { SyncerResult } from "../../types";
import { STALI_OPENAI_BASE_URL } from "../../constants/api";
import { readJsonFile, writeJsonFile, readTomlFile, writeTomlFile } from "../../utils/file";
import { createTimestampBackup } from "../../utils/backup";

export async function patchGenericJsonTool(
  toolId: string,
  toolName: string,
  configPath: string,
  apiKey: string,
  model?: string
): Promise<SyncerResult> {
  try {
    const backupPath = await createTimestampBackup(configPath);
    const data = (await readJsonFile(configPath)) || {};
    data.apiKey = apiKey.trim();
    data.baseUrl = STALI_OPENAI_BASE_URL;
    if (model) data.model = model;
    await writeJsonFile(configPath, data);
    return {
      toolId,
      toolName,
      success: true,
      message: `Cấu hình ${toolName} thành công!`,
      configPath,
      backupPath: backupPath || undefined,
    };
  } catch (e: any) {
    return {
      toolId,
      toolName,
      success: false,
      message: `Lỗi cấu hình ${toolName}`,
      error: e?.message || String(e),
    };
  }
}

export async function patchGenericTomlTool(
  toolId: string,
  toolName: string,
  configPath: string,
  apiKey: string,
  model?: string
): Promise<SyncerResult> {
  try {
    const backupPath = await createTimestampBackup(configPath);
    const data = (await readTomlFile(configPath)) || {};
    data.api_key = apiKey.trim();
    data.base_url = STALI_OPENAI_BASE_URL;
    if (model) data.model = model;
    await writeTomlFile(configPath, data);
    return {
      toolId,
      toolName,
      success: true,
      message: `Cấu hình ${toolName} thành công!`,
      configPath,
      backupPath: backupPath || undefined,
    };
  } catch (e: any) {
    return {
      toolId,
      toolName,
      success: false,
      message: `Lỗi cấu hình ${toolName}`,
      error: e?.message || String(e),
    };
  }
}
