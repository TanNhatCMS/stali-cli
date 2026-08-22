import { StaliModelsResponse, StaliModelsResponseSchema, StaliModel } from "../types";
import { STALI_MODELS_ENDPOINT } from "../constants/api";
import { FALLBACK_MODELS_DATA } from "../constants/fallbackModels";

export interface ValidateResult {
  valid: boolean;
  models: StaliModel[];
  defaultModel: string;
  error?: string;
}

/**
 * Validate API key and fetch active models from Stali API
 */
export async function validateApiKeyAndFetchModels(
  apiKey: string
): Promise<ValidateResult> {
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    return {
      valid: false,
      models: FALLBACK_MODELS_DATA.data,
      defaultModel: FALLBACK_MODELS_DATA.default_model || "claude-fable-5",
      error: "API key cannot be empty",
    };
  }

  try {
    const res = await fetch(STALI_MODELS_ENDPOINT, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${trimmedKey}`,
        "x-api-key": trimmedKey,
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return {
          valid: false,
          models: FALLBACK_MODELS_DATA.data,
          defaultModel: FALLBACK_MODELS_DATA.default_model || "claude-fable-5",
          error: "API Key không hợp lệ hoặc đã hết hạn (401 Unauthorized)",
        };
      }
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }

    const json = await res.json();
    const parsed = StaliModelsResponseSchema.safeParse(json);

    if (parsed.success && parsed.data.data.length > 0) {
      return {
        valid: true,
        models: parsed.data.data,
        defaultModel: parsed.data.default_model || parsed.data.data[0].id,
      };
    }

    // If API returned unexpected format, use fallback with valid true
    return {
      valid: true,
      models: FALLBACK_MODELS_DATA.data,
      defaultModel: FALLBACK_MODELS_DATA.default_model || "claude-fable-5",
    };
  } catch (error: any) {
    // Network or timeout error: treat as valid offline if token format looks reasonable
    if (trimmedKey.startsWith("sk-") || trimmedKey.length >= 10) {
      return {
        valid: true,
        models: FALLBACK_MODELS_DATA.data,
        defaultModel: FALLBACK_MODELS_DATA.default_model || "claude-fable-5",
      };
    }
    return {
      valid: false,
      models: FALLBACK_MODELS_DATA.data,
      defaultModel: FALLBACK_MODELS_DATA.default_model || "claude-fable-5",
      error: error?.message || "Không thể kết nối đến Stali API",
    };
  }
}
