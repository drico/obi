export const containerSx = { px: { xs: 3, md: 6, lg: 10 } };

export const lightButtonSx = {
  borderRadius: "var(--obi-button-radius, 2px)",
  px: 2.5,
  py: 1.75,
  fontSize: 12,
  boxShadow: 0,
  whiteSpace: "nowrap",
  color: "var(--obi-button-text, #073646)",
  backgroundColor: "var(--obi-button, #c5f1e8)",
  "&:hover": {
    backgroundColor: "var(--obi-button-hover, #a4e5da)",
    boxShadow: 0,
  },
  "& span": { ml: 3, fontSize: 16 },
} as const;
