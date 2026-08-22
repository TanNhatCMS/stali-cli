import React from "react";
import { Box, Text } from "ink";
import { Card } from "./components/Card";
import { SyncerResult } from "../types";

interface SetupDoneProps {
  results: SyncerResult[];
  model: string;
  onExit: () => void;
}

export const SetupDone: React.FC<SetupDoneProps> = ({
  results,
  model,
}) => {
  return (
    <Card title="🎉 BƯỚC 5: CÀI ĐẶT THÀNH CÔNG!" borderColor="green">
      <Box flexDirection="column" gap={1}>
        <Text bold color="green">
          ✅ Đã hoàn tất cài đặt Stali API cho các công cụ của bạn!
        </Text>

        <Box flexDirection="column" marginY={1}>
          <Text bold color="yellow">
            🤖 Model mặc định: <Text color="white">{model}</Text>
          </Text>
          <Text bold color="cyan">
            📁 File cấu hình Stali: <Text color="white">~/.stali/config.json</Text>
          </Text>
        </Box>

        <Box flexDirection="column">
          <Text bold color="magenta">Chi tiết các file đã patch an toàn:</Text>
          {results.map((res, i) => (
            <Box key={i} flexDirection="column" marginLeft={1} marginY={0}>
              <Text color="green">
                • {res.toolName}: <Text color="white">{res.configPath}</Text>
              </Text>
              {res.backupPath && (
                <Box marginLeft={2}>
                  <Text color="gray">↳ Bản sao lưu timestamp: {res.backupPath}</Text>
                </Box>
              )}
            </Box>
          ))}
        </Box>

        <Box borderStyle="single" borderColor="green" paddingX={1} marginTop={1}>
          <Text bold color="yellow">
            🚀 Hướng dẫn khởi chạy:
          </Text>
          <Text color="white">
            Mở terminal mới và gõ lệnh: <Text bold color="cyan">claude</Text> hoặc <Text bold color="cyan">codex</Text> để bắt đầu sử dụng ngay!
          </Text>
        </Box>
      </Box>
    </Card>
  );
};
