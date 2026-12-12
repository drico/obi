export const headerSx = {
  root: { backgroundColor: "var(--obi-paper, #fff)" },
  inner: {
    minHeight: 92, display: "flex", alignItems: "center",
    justifyContent: "space-between", gap: { xs: 2.5, md: 4 },
    flexWrap: { xs: "wrap", lg: "nowrap" },
    pt: { xs: 2.5, lg: 0 }, pb: { xs: 2, lg: 0 },
  },
  nav: {
    display: "flex", alignItems: "center",
    justifyContent: { xs: "flex-start", lg: "center" },
    columnGap: { xs: 2.5, md: 3, xl: 5 }, rowGap: 1.5,
    order: { xs: 3, lg: 0 }, width: { xs: 1, lg: "auto" },
    flexWrap: { xs: "wrap", lg: "nowrap" },
    "& a": {
      fontSize: { xs: 11, md: 12 }, fontWeight: 700,
      textDecoration: "none", whiteSpace: "nowrap",
    },
    "& a:hover": { color: "var(--obi-accent, #1ca69e)" },
  },
  action: {
    borderRadius: "var(--obi-button-radius, 2px)",
    px: { xs: 1.5, md: 2.5 }, py: { xs: 1.5, md: 1.75 },
    fontSize: { xs: 10, md: 12 }, boxShadow: 0, whiteSpace: "nowrap",
    backgroundColor: "var(--obi-ink, #123d4c)", color: "#fff",
    "&:hover": { backgroundColor: "var(--obi-accent, #20586a)", boxShadow: 0 },
    "& span": { ml: { xs: 1, md: 3 }, fontSize: 16 },
  },
} as const;
