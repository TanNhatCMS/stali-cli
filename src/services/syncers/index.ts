import { SyncerResult } from "../../types";
import { patchClaudeSettings } from "./claude";
import { patchCodexSettings } from "./codex";
import { patchOpenClawSettings } from "./openclaw";
import { patchDeepSeekSettings } from "./deepseek";
import { patchQwenSettings } from "./qwen";
import { patchOpenCodeSettings } from "./opencode";
import { patchKiloSettings } from "./kilo";
import { patchDroidSettings } from "./droid";
import { patchClineSettings } from "./cline";
import { patchRooSettings } from "./roo";
import { patchGrokSettings } from "./grok";
import { patchCoworkSettings } from "./cowork";
import { patchJcodeSettings } from "./jcode";

export {
  patchClaudeSettings,
  patchCodexSettings,
  patchOpenClawSettings,
  patchDeepSeekSettings,
  patchQwenSettings,
  patchOpenCodeSettings,
  patchKiloSettings,
  patchDroidSettings,
  patchClineSettings,
  patchRooSettings,
  patchGrokSettings,
  patchCoworkSettings,
  patchJcodeSettings,
};

/**
 * Dispatch syncer by toolId
 */
export async function syncTool(
  toolId: string,
  apiKey: string,
  model?: string
): Promise<SyncerResult> {
  switch (toolId) {
    case "claude":
      return patchClaudeSettings(apiKey, model);
    case "codex":
      return patchCodexSettings(apiKey, model);
    case "openclaw":
      return patchOpenClawSettings(apiKey, model);
    case "deepseek-tui":
      return patchDeepSeekSettings(apiKey, model);
    case "qwen":
      return patchQwenSettings(apiKey, model);
    case "opencode":
      return patchOpenCodeSettings(apiKey, model);
    case "kilo":
      return patchKiloSettings(apiKey, model);
    case "droid":
      return patchDroidSettings(apiKey, model);
    case "cline":
      return patchClineSettings(apiKey, model);
    case "roo":
      return patchRooSettings(apiKey, model);
    case "grok-build":
      return patchGrokSettings(apiKey, model);
    case "cowork":
      return patchCoworkSettings(apiKey, model);
    case "jcode":
      return patchJcodeSettings(apiKey, model);
    default:
      return {
        toolId,
        toolName: toolId,
        success: false,
        message: `Chưa hỗ trợ syncer cho ${toolId}`,
        error: "Unknown toolId",
      };
  }
}
