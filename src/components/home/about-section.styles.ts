export const aboutSx = {
  grid: {
    display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
    gap: { xs: 4, md: 8, lg: 12 },
  },
  statement: {
    mt: { xs: 4.5, md: 10 }, color: "var(--obi-statement, #b6d2c8)",
    fontSize: { xs: 32, md: 40, lg: 52 }, fontWeight: 700,
    lineHeight: 1.1, letterSpacing: "-.05em",
    fontFamily: "var(--obi-heading-font, inherit)",
    "& span": { color: "var(--obi-accent, #28b0a5)" },
  },
  body: { mt: 2.5 },
  values: { mt: 4.5, borderTop: "1px solid var(--obi-line, #d7e1dc)" },
  value: {
    display: "grid", gridTemplateColumns: "120px 1fr", gap: 2.5, py: 2.5,
    borderBottom: "1px solid var(--obi-line, #d7e1dc)", fontSize: 13,
    "& span": { color: "var(--obi-muted, #617779)" },
  },
} as const;
