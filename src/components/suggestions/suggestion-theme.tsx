"use client";

import Box from "@mui/material/Box";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useMemo, type ReactNode } from "react";
import type { GraphicSuggestion } from "@/data/suggestions";
import baseTheme from "@/theme";
import { suggestionThemeSx } from "./suggestion-theme.styles";

export default function SuggestionTheme({
  suggestion,
  children,
}: {
  suggestion: GraphicSuggestion;
  children: ReactNode;
}) {
  const theme = useMemo(() => createTheme({
    spacing: suggestion.spacing,
    palette: {
      primary: { main: suggestion.colors.accent },
      text: { primary: suggestion.colors.ink, secondary: suggestion.colors.muted },
      background: { default: suggestion.colors.paper },
    },
    typography: {
      fontFamily: suggestion.bodyFont,
      button: { textTransform: "none", fontWeight: 700 },
    },
    shape: baseTheme.shape,
  }), [suggestion]);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={suggestionThemeSx(suggestion)}>{children}</Box>
    </ThemeProvider>
  );
}
