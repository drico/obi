export const referenceCardSx = {
  root: {
    minHeight: { xs: 230, md: 265 }, p: 3.5, display: "flex",
    flexDirection: "column", justifyContent: "space-between",
    color: "var(--obi-reference-text, #fff)", overflow: "hidden",
    borderRadius: "var(--obi-card-radius, 0px)",
  },
  one: {
    background: "var(--obi-reference-one, radial-gradient(ellipse at 80% 8%, #328584, transparent 55%), linear-gradient(125deg, #103d4e, #1d5e66))",
  },
  two: {
    background: "var(--obi-reference-two, radial-gradient(ellipse at 75% 0%, #87aaa0, transparent 50%), linear-gradient(125deg, #2b5958, #557d70))",
  },
  top: {
    display: "flex", justifyContent: "space-between", gap: 2,
    color: "var(--obi-reference-text, #c8e1da)", fontSize: 9,
    fontWeight: 700, letterSpacing: "1.3px",
  },
  location: {
    fontSize: 10, fontWeight: 700, letterSpacing: "1.4px",
    color: "var(--obi-reference-text, #b8ddd3)",
  },
  title: {
    my: 1, fontSize: 29, fontWeight: 700, letterSpacing: "-.04em",
    fontFamily: "var(--obi-heading-font, inherit)",
  },
  description: { fontSize: 13, lineHeight: 1.6, color: "var(--obi-reference-text, #e1efea)" },
} as const;
