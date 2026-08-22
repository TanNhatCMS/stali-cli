import React from "react";
import { Box, Text } from "ink";
import SelectInput from "ink-select-input";
import { Card } from "./components/Card";

interface MainMenuProps {
  apiKey?: string;
  onSelect: (action: "configure" | "models" | "change-key" | "exit") => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ apiKey, onSelect }) => {
  const maskedKey = apiKey
    ? apiKey.slice(0, 7) + "..." + apiKey.slice(-4)
    : "Chưa cấu hình";

  const items = [
    {
      label: "⚡ Cấu hình ứng dụng AI",
      value: "configure" as const,
    },
    {
      label: "📊 Xem bảng giá & danh sách Model Stali API",
      value: "models" as const,
    },
    {
      label: "🔑 Cài đặt API Token",
      value: "change-key" as const,
    },
    {
      label: "🚪 Thoát",
      value: "exit" as const,
    },
  ];

  return (
    <Card title="📋 MENU CHÍNH - STALI API" borderColor="cyan">
      <Box flexDirection="column" gap={1}>
        <Text color="gray">
          Dùng phím mũi tên [ ↑ ] [ ↓ ] để di chuyển và nhấn [ Enter ] để chọn:
        </Text>

        <SelectInput items={items} onSelect={(item) => onSelect(item.value)} />
      </Box>
    </Card>
  );
};
