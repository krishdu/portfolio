import { IconButton, Tooltip, useColorMode } from "@chakra-ui/react";
import { FiMoon, FiSun } from "react-icons/fi";

export const ColorModeToggle = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const next = colorMode === "light" ? "dark" : "light";
  return (
    <Tooltip label={`Switch to ${next} mode`} openDelay={400}>
      <IconButton
        aria-label={`Switch to ${next} mode`}
        icon={colorMode === "light" ? <FiMoon /> : <FiSun />}
        variant="ghost"
        onClick={toggleColorMode}
      />
    </Tooltip>
  );
};
