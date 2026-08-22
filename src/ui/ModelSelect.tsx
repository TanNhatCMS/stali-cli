import React from "react";
import { Box, Text } from "ink";
import SelectInput from "ink-select-input";
import { StaliModel } from "../types";
import { Card } from "./components/Card";
import { formatPricingSummary } from "../utils/format";

interface ModelSelectProps {
  toolId: string;
  models: StaliModel[];
  onSelect: (modelId: string) => void;
}

export const ModelSelect: React.FC<ModelSelectProps> = ({
  toolId,
  models,
  onSelect,
}) => {
  // Filter compatible models based on tool protocol
  const isAnthropic = toolId === "claude" || toolId === "openclaw";
  const filtered = models.filter((m) => {
    if (isAnthropic) {
      return m.supported_endpoint_types.includes("anthropic");
    }
    return m.supported_endpoint_types.includes("openai");
  });

  const displayModels = filtered.length > 0 ? filtered : models;

  const items = displayModels.map((m) => ({
    label: `${m.display_name} (${m.id}) - ${formatPricingSummary(m.billing_unit, m.pricing)}`,
    value: m.id,
  }));

  return (
    <Card title="🤖 BƯỚC 4: CHỌN MODEL MẶC ĐỊNH CHO ỨNG DỤNG" borderColor="yellow">
      <Box flexDirection="column" gap={1}>
        <Text color="gray">
          Chọn model AI bạn muốn sử dụng mặc định:
        </Text>

        <SelectInput items={items} onSelect={(item) => onSelect(item.value)} />
      </Box>
    </Card>
  );
};
