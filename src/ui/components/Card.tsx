import React from "react";
import { Box, Text } from "ink";

interface CardProps {
  title?: string;
  borderColor?: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  borderColor = "cyan",
  children,
}) => {
  return (
    <Box
      flexDirection="column"
      borderStyle="round"
      borderColor={borderColor}
      paddingX={1}
      paddingY={0}
      marginY={1}
    >
      {title && (
        <Box marginBottom={1}>
          <Text bold color={borderColor}>
            {title}
          </Text>
        </Box>
      )}
      {children}
    </Box>
  );
};

interface BadgeProps {
  label: string;
  color?: string;
}

export const Badge: React.FC<BadgeProps> = ({ label, color = "green" }) => {
  return (
    <Text backgroundColor={color} color="black" bold>
      {` ${label} `}
    </Text>
  );
};
