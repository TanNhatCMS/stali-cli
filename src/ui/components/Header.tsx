import React from "react";
import { Box, Text } from "ink";
import Gradient from "ink-gradient";

interface HeaderProps {
  version?: string;
}

export const Header: React.FC<HeaderProps> = ({ version = "1.0.0" }) => {
  return (
    <Box flexDirection="column" marginY={1}>
      <Gradient name="retro">
        <Text bold>
{`  ███████╗████████╗ █████╗ ██╗     ██╗      ██████╗██╗     ██╗
  ██╔════╝╚══██╔══╝██╔══██╗██║     ██║     ██╔════╝██║     ██║
  ███████╗   ██║   ███████║██║     ██║     ██║     ██║     ██║
  ╚════██║   ██║   ██╔══██║██║     ██║     ██║     ██║     ██║
  ███████║   ██║   ██║  ██║███████╗██║     ╚██████╗███████╗██║
  ╚══════╝   ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝      ╚═════╝╚══════╝╚═╝`}
        </Text>
      </Gradient>
      <Box justifyContent="space-between" marginTop={1} paddingX={1}>
        <Text color="gray">Stali API Config Manager & CLI Integrator (https://api.stali.vn)</Text>
        <Text color="cyan">v{version}</Text>
      </Box>
    </Box>
  );
};
