export const heroSx = {
  root: {
    position: "relative", overflow: "hidden",
    backgroundColor: "#073d4d", color: "var(--obi-hero-text, #fff)",
    "&::before": {
      content: '""', position: "absolute", inset: 0,
      background: "var(--obi-hero-background, radial-gradient(ellipse at 86% 54%, #176775 0, transparent 53%), linear-gradient(110deg, #082e3d 3%, #074555 100%))",
    },
  },
  art: {
    position: "absolute", width: { xs: 1, md: 0.68, lg: 0.6 },
    maxWidth: { lg: 820 }, height: 1, right: { xs: "-25%", md: 0 }, top: 0,
    opacity: {
      xs: "var(--obi-art-mobile-opacity, 0.24)",
      md: "var(--obi-art-opacity, 0.45)",
      lg: "var(--obi-art-opacity, 0.8)",
    },
    objectFit: "contain",
  },
  inner: {
    minHeight: { xs: 560, lg: 615 }, position: "relative",
    display: "flex", alignItems: "center",
    justifyContent: "var(--obi-hero-justify, flex-start)",
  },
  copy: {
    position: "relative", zIndex: 1,
    pt: { xs: 10, md: 12.5 }, pb: { xs: 16, md: 15 },
    maxWidth: "var(--obi-hero-width, 720px)",
    textAlign: "var(--obi-hero-align, left)",
  },
  title: {
    mt: 4, mb: 3,
    fontSize: { xs: 40, sm: 55, md: 60, lg: "var(--obi-hero-size, 76px)" },
    fontFamily: "var(--obi-heading-font, inherit)",
    lineHeight: 1.08,
    letterSpacing: "var(--obi-heading-tracking, -.055em)",
    fontWeight: "var(--obi-heading-weight, 700)",
    "& span": { color: "var(--obi-hero-accent, #8de0d6)" },
  },
  description: {
    maxWidth: 435, mx: "var(--obi-hero-copy-margin, 0)",
    color: "var(--obi-hero-muted, #d0e0df)",
    fontSize: { xs: 15, md: 16 }, lineHeight: 1.8,
  },
  actions: {
    display: "flex", alignItems: "center", gap: 3.5, mt: 4.5, flexWrap: "wrap",
    justifyContent: "var(--obi-hero-justify, flex-start)",
  },
  textLink: {
    fontSize: 12, fontWeight: 700, textDecoration: "none",
    color: "var(--obi-hero-text, #fff)", "& span": { ml: 1.5 },
  },
  caption: {
    position: "absolute", right: { md: 48, lg: 80 }, bottom: 112,
    display: { xs: "none", md: "var(--obi-caption-display, flex)" },
    alignItems: "center", gap: 1.5, color: "var(--obi-hero-muted, #b7d5d3)",
    fontSize: 9, fontWeight: 700, lineHeight: 1.6, letterSpacing: "1.2px",
  },
  captionLine: {
    width: 32, height: "1px", backgroundColor: "var(--obi-hero-accent, #7bc8c2)",
  },
  bottom: {
    position: "absolute", bottom: 0, left: { xs: 24, md: 48, lg: 80 },
    right: { xs: 24, md: 48, lg: 80 }, py: 2.5,
    borderTop: "1px solid var(--obi-hero-line, #ffffff2b)",
    display: "flex", justifyContent: "space-between", gap: 2.5,
    color: "var(--obi-hero-muted, #a5c4c4)", fontSize: { xs: 8, md: 9 },
    letterSpacing: "1.3px", fontWeight: 700,
    "& span:last-child": { textAlign: { xs: "right", md: "start" } },
  },
  eyebrow: { display: "flex", justifyContent: "var(--obi-hero-justify, flex-start)" },
} as const;
