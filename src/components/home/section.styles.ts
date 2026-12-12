export const sectionSx = {
  root: { pt: { xs: 9, md: 13 }, pb: { xs: 10, md: 14.5 } },
  heading: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    mb: { xs: 4.5, md: 6 },
  },
  index: {
    color: "var(--obi-muted, #94a8a5)", fontSize: 10, fontWeight: 700,
    letterSpacing: "1.3px",
  },
  title: {
    fontSize: { xs: 35, md: 44, lg: 57 },
    fontFamily: "var(--obi-heading-font, inherit)",
    lineHeight: 1.13, letterSpacing: "var(--obi-heading-tracking, -.05em)",
    fontWeight: "var(--obi-heading-weight, 700)", color: "var(--obi-ink, #123d4c)",
    "& span": { color: "var(--obi-accent, #68a79e)" },
  },
  intro: {
    display: "flex", justifyContent: "space-between",
    alignItems: { xs: "flex-start", md: "flex-end" },
    flexDirection: { xs: "column", md: "row" },
    gap: { xs: 3, md: 5 }, mb: { xs: 4.5, md: 6.5 },
    "& > p": { maxWidth: 340 },
  },
  eyebrow: {
    fontSize: 10, fontWeight: 700, letterSpacing: "1.8px",
    textTransform: "uppercase", color: "var(--obi-accent, #197c7d)",
    display: "flex", alignItems: "center", gap: 1.25,
  },
  eyebrowLight: { color: "var(--obi-hero-accent, #8be1d8)" },
  eyebrowDot: {
    width: 7, height: 7, borderRadius: "50%",
    backgroundColor: "var(--obi-accent, #26b7ad)",
  },
  eyebrowRule: { width: 23, height: "1px", backgroundColor: "currentColor" },
  lead: { fontSize: 19, fontWeight: 600, lineHeight: 1.55, letterSpacing: "-.02em" },
  body: { color: "var(--obi-muted, #5b7074)", fontSize: 14, lineHeight: 1.85 },
  introBody: { mt: 2.5 },
  backgrounds: {
    expertise: { backgroundColor: "var(--obi-paper, #f8f9f6)" },
    missions: { backgroundColor: "var(--obi-tint, #eaf1ed)" },
    references: { backgroundColor: "var(--obi-paper, #fff)" },
    about: { backgroundColor: "var(--obi-tint, #f4f6f1)" },
  },
} as const;
