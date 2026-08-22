import React from "react";
import { Box, Text, useInput } from "ink";
import { StaliModel } from "../types";
import { Card } from "./components/Card";
import { formatPricingSummary, formatTokens } from "../utils/format";

interface PriceTableProps {
  models: StaliModel[];
  onContinue: () => void;
}

export const PriceTable: React.FC<PriceTableProps> = ({ models, onContinue }) => {
  useInput((input, key) => {
    if (key.return || input === " ") {
      onContinue();
    }
  });

  // Top highlight models
  const claudeModels = models.filter((m) => m.id.startsWith("claude-") || m.id.startsWith("req/claude-")).slice(0, 5);
  const gptModels = models.filter((m) => m.id.startsWith("gpt-") || m.id.startsWith("req/gpt-")).slice(0, 4);
  const otherModels = models.filter((m) => !m.id.startsWith("claude-") && !m.id.startsWith("gpt-") && !m.id.startsWith("req/claude-") && !m.id.startsWith("req/gpt-")).slice(0, 4);

  const displayList = [...claudeModels, ...gptModels, ...otherModels];

  return (
    <Card title="📊 BƯỚC 2: BẢNG GIÁ & DANH SÁCH MODEL STALI API" borderColor="green">
      <Box flexDirection="column" gap={1}>
        <Box justifyContent="space-between" borderStyle="single" borderColor="gray" paddingX={1}>
          <Text bold color="cyan">Tên Model / Mã ID</Text>
          <Text bold color="yellow">Giá Token / Lượt</Text>
          <Text bold color="magenta">Context</Text>
          <Text bold color="green">Giao thức</Text>
        </Box>

        {displayList.map((model) => (
          <Box key={model.id} justifyContent="space-between" paddingX={1}>
            <Box width="35%">
              <Text bold color="white">{model.display_name} </Text>
              <Text color="gray">({model.id})</Text>
            </Box>
            <Box width="30%">
              <Text color="yellow">{formatPricingSummary(model.billing_unit, model.pricing)}</Text>
            </Box>
            <Box width="15%">
              <Text color="magenta">{formatTokens(model.context_window)}</Text>
            </Box>
            <Box width="15%">
              <Text color="green">{model.supported_endpoint_types.join(", ")}</Text>
            </Box>
          </Box>
        ))}

        <Box marginTop={1} borderStyle="single" borderColor="cyan" paddingX={1} justifyContent="center">
          <Text color="cyan" bold>
            👉 Nhấn [ Enter ] hoặc [ Phím cách ] để chuyển sang Bước chọn ứng dụng cần cài đặt...
          </Text>
        </Box>
      </Box>
    </Card>
  );
};
