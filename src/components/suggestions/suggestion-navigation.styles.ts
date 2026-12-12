export const suggestionNavSx = {
  root: {
    px: { xs: 2, md: 4 }, py: 2, backgroundColor: "#17212c", color: "#fff",
    display: "flex", flexDirection: { xs: "column", md: "row" },
    alignItems: { xs: "flex-start", md: "center" },
    justifyContent: "space-between", gap: 2,
  },
  title: { fontSize: 14, fontWeight: 700 },
  description: { fontSize: 12, color: "#c5d0db", maxWidth: 620 },
  links: { display: "flex", gap: 1, flexWrap: "wrap" },
  link: {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    minWidth: 36, minHeight: 36, px: 1, border: "1px solid #526170",
    borderRadius: 1, fontSize: 12, textDecoration: "none",
    "&:hover": { backgroundColor: "#35495c" },
    "&[aria-current=page]": { backgroundColor: "#ffffff", color: "#17212c" },
  },
} as const;
