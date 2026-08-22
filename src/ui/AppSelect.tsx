import React from "react";
import { Box, Text } from "ink";
import SelectInput from "ink-select-input";
import { Card } from "./components/Card";
import { SUPPORTED_TOOLS } from "../constants/tools";

interface AppSelectProps {
  onSelect: (toolId: string) => void;
}

export const AppSelect: React.FC<AppSelectProps> = ({ onSelect }) => {
  const items = [
    {
      label: "⚡ Cả Claude Code & Codex CLI (Khuyên dùng)",
      value: "all-primary",
    },
    ...SUPPORTED_TOOLS.map((tool) => ({
      label: `${tool.icon} ${tool.name} (${tool.protocol.toUpperCase()}) - ${tool.description}`,
      value: tool.id,
    })),
  ];

  return (
    <Card title="🎯 BƯỚC 3: CHỌN ỨNG DỤNG CẦN CÀI ĐẶT STALI API" borderColor="cyan">
      <Box flexDirection="column" gap={1}>
        <Text color="gray">Dùng phím mũi tên [ ↑ ] [ ↓ ] để di chuyển và nhấn [ Enter ] để chọn:</Text>

        <SelectInput items={items} onSelect={(item) => onSelect(item.value)} />
      </Box>
    </Card>
  );
};
