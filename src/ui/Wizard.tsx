import React, { useState, useEffect } from "react";
import { Box, useApp } from "ink";
import { Header } from "./components/Header";
import { TokenInput } from "./TokenInput";
import { PriceTable } from "./PriceTable";
import { AppSelect } from "./AppSelect";
import { ModelSelect } from "./ModelSelect";
import { SetupDone } from "./SetupDone";
import { StaliModel, SyncerResult } from "../types";
import { loadStaliConfig, saveStaliConfig } from "../services/config";
import { validateApiKeyAndFetchModels } from "../services/api";
import { syncTool } from "../services/syncers";

interface WizardProps {
  initialKey?: string;
}

type WizardStep = "token" | "pricing" | "app" | "model" | "done";

export const Wizard: React.FC<WizardProps> = ({ initialKey }) => {
  const { exit } = useApp();
  const [step, setStep] = useState<WizardStep>("token");
  const [apiKey, setApiKey] = useState<string>(initialKey || "");
  const [models, setModels] = useState<StaliModel[]>([]);
  const [selectedTool, setSelectedTool] = useState<string>("claude");
  const [selectedModel, setSelectedModel] = useState<string>("claude-fable-5");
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
        handleTokenSubmit(cfg.apiKey);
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
      setStep("pricing");
    } else {
      setError(res.error || "Token không hợp lệ");
    }
  };

  const handlePriceContinue = () => {
    setStep("app");
  };

  const handleAppSelect = (toolId: string) => {
    setSelectedTool(toolId);
    setStep("model");
  };

  const handleModelSelect = async (modelId: string) => {
    setSelectedModel(modelId);
    setLoading(true);

    const syncResults: SyncerResult[] = [];

    if (selectedTool === "all-primary") {
      // Patch both Claude Code & Codex CLI
      const resClaude = await syncTool("claude", apiKey, modelId);
      const resCodex = await syncTool("codex", apiKey, modelId);
      syncResults.push(resClaude, resCodex);
    } else {
      const res = await syncTool(selectedTool, apiKey, modelId);
      syncResults.push(res);
    }

    await saveStaliConfig({
      currentModel: modelId,
      configuredApps: {
        [selectedTool]: {
          configured: true,
          model: modelId,
          updatedAt: new Date().toISOString(),
        },
      },
    });

    setResults(syncResults);
    setLoading(false);
    setStep("done");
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

      {step === "pricing" && (
        <PriceTable models={models} onContinue={handlePriceContinue} />
      )}

      {step === "app" && <AppSelect onSelect={handleAppSelect} />}

      {step === "model" && (
        <ModelSelect
          toolId={selectedTool}
          models={models}
          onSelect={handleModelSelect}
        />
      )}

      {step === "done" && (
        <SetupDone
          results={results}
          model={selectedModel}
          onExit={() => exit()}
        />
      )}
    </Box>
  );
};
