export const contactSx = {
  root: {
    py: { xs: 8, md: 10 }, backgroundColor: "var(--obi-contact, #0c5260)",
    color: "var(--obi-contact-text, #fff)",
  },
  inner: {
    display: "flex", justifyContent: "space-between",
    alignItems: { xs: "flex-start", md: "flex-end" },
    flexDirection: { xs: "column", md: "row" }, gap: 4.5,
  },
  title: {
    mt: 3, mb: 2, fontSize: { xs: 37, md: 48, lg: 62 },
    fontWeight: "var(--obi-heading-weight, 700)", lineHeight: 1.08,
    fontFamily: "var(--obi-heading-font, inherit)", letterSpacing: "-.05em",
    "& span": { color: "var(--obi-contact-accent, #9ce0d4)" },
  },
  description: {
    color: "var(--obi-contact-text, #d2e8e1)", fontSize: 14, lineHeight: 1.7,
  },
  action: {
    backgroundColor: "var(--obi-contact-button, var(--obi-button, #c5f1e8))",
    color: "var(--obi-contact-button-text, var(--obi-button-text, #073646))",
    "&:hover": {
      backgroundColor: "var(--obi-contact-button, var(--obi-button-hover, #a4e5da))",
    },
  },
} as const;
