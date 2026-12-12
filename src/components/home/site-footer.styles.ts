export const footerSx = {
  root: {
    pt: 8, pb: 3, backgroundColor: "var(--obi-dark, #082f3d)",
    color: "var(--obi-footer-text, #fff)",
  },
  main: {
    display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "2fr 1fr 1fr" },
    rowGap: { xs: 5, md: 4.5 }, columnGap: { xs: 2.5, md: 4.5 }, pb: 8,
    "& a:hover": { color: "var(--obi-hero-accent, #1ca69e)" },
    "& > div:first-of-type": { gridColumn: { xs: "1 / -1", md: "auto" } },
  },
  description: {
    mt: 3, color: "var(--obi-footer-muted, #a9c2c1)", fontSize: 12, lineHeight: 1.8,
  },
  links: {
    display: "flex", flexDirection: "column", alignItems: "flex-start",
    gap: 1.5, fontSize: 12, "& a": { textDecoration: "none" },
    "& > span:first-of-type": {
      mb: 1, color: "var(--obi-footer-muted, #87aba9)",
      fontSize: 9, fontWeight: 700, letterSpacing: "1.4px",
    },
  },
  location: { color: "var(--obi-footer-muted, #b7cfca)" },
  bottom: {
    borderTop: "1px solid var(--obi-footer-line, #ffffff24)", pt: 3,
    display: "flex", justifyContent: "space-between", gap: 2,
    color: "var(--obi-footer-muted, #94b3b0)", fontSize: 10,
    flexDirection: { xs: "column", md: "row" },
  },
} as const;
