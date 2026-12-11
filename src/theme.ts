"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#063c52",
    },
    text: { primary: "#123d4c", secondary: "#536c73" },
    background: { default: "#f8f9f6" },
  },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    button: { textTransform: "none", fontWeight: 700 },
  },
  shape: {
    borderRadius: 2,
  },
});

export default theme;
