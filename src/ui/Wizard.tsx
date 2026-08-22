import React, { useState, useEffect } from "react";
import { Box, useApp } from "ink";
import { Header } from "./components/Header";
import { TokenInput } from "./TokenInput";
import { MainMenu } from "./MainMenu";
import { PriceTable } from "./PriceTable";
import { AppSelect } from "./AppSelect";
import { ToolDetailMenu, ToolMenuAction } from "./ToolDetailMenu";
import { ClaudeDraftConfig } from "./tools/ClaudeDetailMenu";
import { CodexDraftConfig } from "./tools/CodexDetailMenu";
import { ModelSelect } from "./ModelSelect";
import { ContextSelect, formatContextDisplay } from "./ContextSelect";
import { ManualInput } from "./ManualInput";
import { ConfigReview } from "./ConfigReview";
import { SetupDone } from "./SetupDone";
import { StaliModel, SyncerResult } from "../types";
import { loadStaliConfig, saveStaliConfig } from "../services/config";
import { validateApiKeyAndFetchModels } from "../services/api";
import {
  getClaudeStatus,
  saveClaudeFullSettings,
  resetClaudeSettings,
} from "../services/syncers/claude";
import {
  getCodexStatus,
  patchCodexSettings,
  resetCodexSettings,
} from "../services/syncers/codex";

interface WizardProps {
  initialKey?: string;
}

type WizardStep =
  | "token"
  | "menu"
  | "pricing"
  | "app"
  | "tool-detail"
  | "model"
  | "manual-model"
  | "context"
  | "manual-context"
  | "review"
  | "done";

export const Wizard: React.FC<WizardProps> = ({ initialKey }) => {
  const { exit } = useApp();
  const [step, setStep] = useState<WizardStep>("token");
  const [apiKey, setApiKey] = useState<string>(initialKey || "");
  const [models, setModels] = useState<StaliModel[]>([]);
  const [selectedTool, setSelectedTool] = useState<string>("claude");
  const [selectedTier, setSelectedTier] = useState<
    "fable" | "sonnet" | "opus" | "haiku" | "all"
  >("all");
  const [selectedModel, setSelectedModel] = useState<string>("claude-fable-5");
  const [claudeDraft, setClaudeDraft] = useState<ClaudeDraftConfig>({
    fable: "claude-fable-5",
    opus: "claude-fable-5",
    sonnet: "claude-sonnet-5",
    haiku: "claude-haiku-4-5",
    context: "",
  });
  const [codexDraft, setCodexDraft] = useState<CodexDraftConfig>({
    model: "req/gpt-5.6-sol",
    subagentModel: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | undefined>();
  const [results, setResults] = useState<SyncerResult[]>([]);

  useEffect(() => {
    async function init() {
      if (initialKey) {
        handleTokenSubmit(initialKey);
        return;
      }

      const cfg = await loadStaliConfig();
      if (cfg?.apiKey) {
        setApiKey(cfg.apiKey);
        setLoading(true);
        const res = await validateApiKeyAndFetchModels(cfg.apiKey);
        setLoading(false);
        if (res.valid) {
          setModels(res.models);
          setStep("menu");
        } else {
          setError(res.error || "Token đã lưu không hợp lệ. Vui lòng nhập lại.");
          setStep("token");
        }
      }
    }
    init();
  }, [initialKey]);

  const handleTokenSubmit = async (token: string) => {
    setLoading(true);
    setError(undefined);

    const res = await validateApiKeyAndFetchModels(token);
    setLoading(false);

    if (res.valid) {
      setApiKey(token);
      setModels(res.models);
      await saveStaliConfig({ apiKey: token });
      setStep("menu");
    } else {
      setError(res.error || "Token không hợp lệ");
    }
  };

  const handleMenuSelect = (
    action: "configure" | "models" | "change-key" | "exit"
  ) => {
    switch (action) {
      case "configure":
        setStep("app");
        break;
      case "models":
        setStep("pricing");
        break;
      case "change-key":
        setStep("token");
        break;
      case "exit":
        exit();
        break;
    }
  };

  const handlePriceContinue = () => {
    setStep("menu");
  };

  const handleAppSelect = async (toolId: string) => {
    if (toolId === "back") {
      setStep("menu");
      return;
    }
    setSelectedTool(toolId);

    if (toolId === "claude") {
      const s = await getClaudeStatus();
      setClaudeDraft({
        fable: s.fableModel || "claude-fable-5",
        opus: s.opusModel || "claude-fable-5",
        sonnet: s.sonnetModel || "claude-sonnet-5",
        haiku: s.haikuModel || "claude-haiku-4-5",
        context: s.maxContextTokens || "",
      });
    } else if (toolId === "codex") {
      const s = await getCodexStatus();
      setCodexDraft({
        model: s.model || "req/gpt-5.6-sol",
        subagentModel: s.subagentModel || "",
      });
    }

    setStep("tool-detail");
  };

  const handleToolAction = async (action: ToolMenuAction) => {
    if (action === "back") {
      setStep("app");
      return;
    }

    if (action === "reset") {
      setLoading(true);
      let res: SyncerResult;
      if (selectedTool === "claude") {
        res = await resetClaudeSettings();
      } else {
        res = await resetCodexSettings();
      }
      setResults([res]);
      setSelectedModel("Default");
      setLoading(false);
      setStep("done");
      return;
    }

    if (action === "apply") {
      setStep("review");
      return;
    }

    if (action === "set-context") {
      setStep("context");
      return;
    }

    // Codex actions
    if (action === "set-model") {
      setSelectedTier("all");
      setStep("model");
      return;
    }

    if (action === "set-subagent") {
      setSelectedTier("haiku");
      setStep("model");
      return;
    }

    // Claude Model selection
    if (action === "quick-setup") {
      setSelectedTier("all");
    } else if (action === "set-fable") {
      setSelectedTier("fable");
    } else if (action === "set-opus") {
      setSelectedTier("opus");
    } else if (action === "set-sonnet") {
      setSelectedTier("sonnet");
    } else if (action === "set-haiku") {
      setSelectedTier("haiku");
    } else {
      setSelectedTier("all");
    }
    setStep("model");
  };

  const handleConfirmApply = async () => {
    setLoading(true);
    let res: SyncerResult;
    if (selectedTool === "claude") {
      res = await saveClaudeFullSettings(apiKey, {
        fableModel: claudeDraft.fable,
        opusModel: claudeDraft.opus,
        sonnetModel: claudeDraft.sonnet,
        haikuModel: claudeDraft.haiku,
        maxContextTokens: claudeDraft.context,
      });
      setSelectedModel(
        `${claudeDraft.fable} (Fable) / ${claudeDraft.sonnet} (Sonnet)`
      );
    } else {
      res = await patchCodexSettings(
        apiKey,
        codexDraft.model || "req/gpt-5.6-sol",
        codexDraft.subagentModel
      );
      setSelectedModel(codexDraft.model || "req/gpt-5.6-sol");
    }

    await saveStaliConfig({
      currentModel:
        selectedTool === "claude" ? claudeDraft.fable : codexDraft.model,
      configuredApps: {
        [selectedTool]: {
          configured: true,
          model:
            selectedTool === "claude" ? claudeDraft.fable : codexDraft.model,
          updatedAt: new Date().toISOString(),
        },
      },
    });

    setResults([res]);
    setLoading(false);
    setStep("done");
  };

  const handleContextSelect = (contextValue: string) => {
    if (contextValue === "back") {
      setStep("tool-detail");
      return;
    }

    if (contextValue === "__MANUAL_CONTEXT__") {
      setStep("manual-context");
      return;
    }

    setClaudeDraft((prev) => ({
      ...prev,
      context: contextValue,
    }));
    setStep("tool-detail");
  };

  const handleManualContextSubmit = (customTokens: string) => {
    setClaudeDraft((prev) => ({
      ...prev,
      context: customTokens,
    }));
    setStep("tool-detail");
  };

  const handleManualModelSubmit = (customModel: string) => {
    if (selectedTool === "claude") {
      if (selectedTier === "all") {
        setClaudeDraft((prev) => ({
          ...prev,
          fable: customModel,
          opus: customModel,
          sonnet: customModel,
          haiku: customModel,
        }));
      } else if (selectedTier === "fable") {
        setClaudeDraft((prev) => ({ ...prev, fable: customModel }));
      } else if (selectedTier === "opus") {
        setClaudeDraft((prev) => ({ ...prev, opus: customModel }));
      } else if (selectedTier === "sonnet") {
        setClaudeDraft((prev) => ({ ...prev, sonnet: customModel }));
      } else if (selectedTier === "haiku") {
        setClaudeDraft((prev) => ({ ...prev, haiku: customModel }));
      }
    } else if (selectedTool === "codex") {
      if (selectedTier === "all") {
        setCodexDraft((prev) => ({
          ...prev,
          model: customModel,
          subagentModel: customModel,
        }));
      } else if (selectedTier === "haiku") {
        setCodexDraft((prev) => ({ ...prev, subagentModel: customModel }));
      } else {
        setCodexDraft((prev) => ({ ...prev, model: customModel }));
      }
    }
    setStep("tool-detail");
  };

  const handleModelSelect = async (modelId: string) => {
    if (modelId === "back") {
      setStep("tool-detail");
      return;
    }

    if (modelId === "__MANUAL_INPUT__") {
      setStep("manual-model");
      return;
    }

    if (selectedTool === "claude") {
      if (selectedTier === "all") {
        setClaudeDraft((prev) => ({
          ...prev,
          fable: modelId,
          opus: modelId,
          sonnet: modelId,
          haiku: modelId,
        }));
      } else if (selectedTier === "fable") {
        setClaudeDraft((prev) => ({ ...prev, fable: modelId }));
      } else if (selectedTier === "opus") {
        setClaudeDraft((prev) => ({ ...prev, opus: modelId }));
      } else if (selectedTier === "sonnet") {
        setClaudeDraft((prev) => ({ ...prev, sonnet: modelId }));
      } else if (selectedTier === "haiku") {
        setClaudeDraft((prev) => ({ ...prev, haiku: modelId }));
      }
      setStep("tool-detail");
      return;
    }

    // Codex tool
    if (selectedTool === "codex") {
      if (selectedTier === "all") {
        setCodexDraft((prev) => ({
          ...prev,
          model: modelId,
          subagentModel: modelId,
        }));
      } else if (selectedTier === "haiku") {
        setCodexDraft((prev) => ({ ...prev, subagentModel: modelId }));
      } else {
        setCodexDraft((prev) => ({ ...prev, model: modelId }));
      }
      setStep("tool-detail");
      return;
    }
  };

  const getPreviewJson = () => {
    if (selectedTool === "claude") {
      const maskedToken = apiKey
        ? `${apiKey.slice(0, 7)}...${apiKey.slice(-4)}`
        : "sk-stali-...";

      const env: Record<string, string> = {
        ANTHROPIC_BASE_URL: "https://api.stali.vn",
        ANTHROPIC_AUTH_TOKEN: maskedToken,
        API_TIMEOUT_MS: "600000",
      };

      if (claudeDraft.fable) env.ANTHROPIC_MODEL = claudeDraft.fable;
      if (claudeDraft.opus) env.ANTHROPIC_DEFAULT_OPUS_MODEL = claudeDraft.opus;
      if (claudeDraft.sonnet) env.ANTHROPIC_DEFAULT_SONNET_MODEL = claudeDraft.sonnet;
      if (claudeDraft.haiku) env.ANTHROPIC_DEFAULT_HAIKU_MODEL = claudeDraft.haiku;
      if (claudeDraft.context) env.CLAUDE_CODE_MAX_CONTEXT_TOKENS = claudeDraft.context;

      return {
        hasCompletedOnboarding: true,
        env,
      };
    }

    return {
      model: codexDraft.model || "req/gpt-5.6-sol",
      model_provider: "stali",
      model_providers: {
        stali: {
          name: "Stali API",
          base_url: "https://api.stali.vn/v1",
          wire_api: "responses",
        },
      },
      agents: {
        subagent: {
          model: codexDraft.subagentModel || codexDraft.model || "req/gpt-5.6-sol",
        },
      },
    };
  };

  return (
    <Box flexDirection="column" paddingX={1}>
      <Header />

      {step === "token" && (
        <TokenInput
          existingToken={apiKey}
          loading={loading}
          error={error}
          onSubmit={handleTokenSubmit}
        />
      )}

      {step === "menu" && (
        <MainMenu apiKey={apiKey} onSelect={handleMenuSelect} />
      )}

      {step === "pricing" && (
        <PriceTable models={models} onContinue={handlePriceContinue} />
      )}

      {step === "app" && <AppSelect onSelect={handleAppSelect} />}

      {step === "tool-detail" && (
        <ToolDetailMenu
          toolId={selectedTool}
          claudeDraft={claudeDraft}
          codexDraft={codexDraft}
          onClaudeDraftChange={setClaudeDraft}
          onCodexDraftChange={setCodexDraft}
          onSelectAction={handleToolAction}
        />
      )}

      {step === "context" && (
        <ContextSelect
          currentContext={claudeDraft.context}
          onSelect={handleContextSelect}
        />
      )}

      {step === "manual-context" && (
        <ManualInput
          title="✍️ NHẬP SỐ TOKEN CONTEXT WINDOW THỦ CÔNG"
          subtitle="Nhập số token tối đa cho CLAUDE_CODE_MAX_CONTEXT_TOKENS (ví dụ: 998000, 498000, 198000...)"
          placeholder="Nhập số tokens (ví dụ: 998000)..."
          defaultValue={claudeDraft.context}
          onSubmit={handleManualContextSubmit}
          onCancel={() => setStep("context")}
        />
      )}

      {step === "model" && (
        <ModelSelect
          toolId={selectedTool}
          tier={selectedTier}
          models={models}
          onSelect={handleModelSelect}
        />
      )}

      {step === "manual-model" && (
        <ManualInput
          title={`✍️ NHẬP MÃ MODEL THỦ CÔNG (${
            selectedTool === "codex"
              ? selectedTier === "haiku"
                ? "SUBAGENT MODEL"
                : "MAIN MODEL"
              : selectedTier.toUpperCase()
          })`}
          subtitle="Nhập tên hoặc mã model tùy chỉnh (ví dụ: req/gpt-5.6-sol, claude-fable-5, ...)"
          placeholder="Nhập mã model..."
          defaultValue={
            selectedTool === "codex"
              ? selectedTier === "haiku"
                ? codexDraft.subagentModel
                : codexDraft.model
              : selectedTier === "sonnet"
              ? claudeDraft.sonnet
              : selectedTier === "opus"
              ? claudeDraft.opus
              : selectedTier === "haiku"
              ? claudeDraft.haiku
              : claudeDraft.fable
          }
          onSubmit={handleManualModelSubmit}
          onCancel={() => setStep("model")}
        />
      )}

      {step === "review" && (
        <ConfigReview
          toolName={selectedTool === "claude" ? "Claude Code" : "OpenAI Codex CLI"}
          filePath={
            selectedTool === "claude"
              ? "~/.claude/settings.json"
              : "~/.codex/config.toml"
          }
          configJson={getPreviewJson()}
          onConfirm={handleConfirmApply}
          onCancel={() => setStep("tool-detail")}
        />
      )}

      {step === "done" && (
        <SetupDone
          results={results}
          model={selectedModel}
          onMenu={() => setStep("menu")}
          onExit={() => exit()}
        />
      )}
    </Box>
  );
};
