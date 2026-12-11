import { useTheme } from "@mui/material";

export const useFarewellStyles = () => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";
  const accent = dark ? "#8DB87A" : "#4A6B3A";

  const proseSx = {
    maxWidth: "70ch",
    lineHeight: 1.8,
    color: theme.palette.text.primary,
    opacity: 0.92,
  };

  const subtitleSx = { ...proseSx, mb: 3, color: theme.palette.text.secondary };

  const hairline = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";

  return { theme, dark, accent, proseSx, subtitleSx, hairline };
};
