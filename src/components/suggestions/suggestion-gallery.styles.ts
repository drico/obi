export const gallerySx = {
  root: { minHeight: "100vh", backgroundColor: "#f4f6f8", py: 8 },
  title: { fontSize: { xs: 32, md: 48 }, fontWeight: 700, mb: 2 },
  description: { maxWidth: 700, color: "text.secondary", mb: 5 },
  grid: {
    display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 3,
  },
  card: {
    display: "flex", flexDirection: "column", overflow: "hidden",
    backgroundColor: "#ffffff", border: "1px solid #dce1e6", borderRadius: 2,
    textDecoration: "none", transition: "box-shadow .2s",
    "&:hover": { boxShadow: 4 },
    "&:focus-visible": { outline: "3px solid #235e9b", outlineOffset: 4 },
  },
  preview: { minHeight: 220, p: 4, display: "flex", flexDirection: "column", justifyContent: "center" },
  previewTitle: { fontSize: { xs: 28, md: 36 }, lineHeight: 1.12, mb: 2 },
  swatches: { display: "flex", gap: 1 },
  swatch: { width: 24, height: 24, borderRadius: "50%", border: "1px solid #ffffff55" },
  details: { p: 3 },
  name: { fontSize: 20, fontWeight: 700, mb: 1 },
  summary: { fontSize: 14, color: "text.secondary" },
} as const;
