export const numberedCardGridSx = {
  display: "grid", gap: 0.125,
  backgroundColor: "var(--obi-line, #d4e2dc)",
  border: "1px solid var(--obi-line, #d4e2dc)",
};

export const numberedCardSx = {
  root: {
    position: "relative", minHeight: { xs: 240, md: 300 }, p: 3.5,
    backgroundColor: "var(--obi-card, #f8faf7)",
    borderRadius: "var(--obi-card-radius, 0px)",
    boxShadow: "var(--obi-card-shadow, none)",
    display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 5,
    borderTop: "var(--obi-card-top-border, none)",
  },
  number: {
    color: "var(--obi-accent, #68a79e)", fontSize: 11,
    fontWeight: 700, letterSpacing: "1px",
  },
  title: {
    fontSize: 19, fontWeight: 700, lineHeight: 1.25,
    fontFamily: "var(--obi-heading-font, inherit)",
    letterSpacing: "-.035em", maxWidth: 230,
  },
  content: { display: "flex", flexDirection: "column", gap: 2 },
  description: { color: "var(--obi-muted, #617779)", fontSize: 13, lineHeight: 1.7 },
  arrow: {
    position: "absolute", right: 28, top: 28,
    color: "var(--obi-accent, #61aa9f)", fontSize: 18,
  },
} as const;
