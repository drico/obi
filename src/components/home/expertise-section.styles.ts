export const expertiseSx = {
  grid: {
    display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
    gap: { xs: 4, md: 8, lg: 12 },
  },
  intro: { maxWidth: 540 },
  cards: {
    gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
    mt: { xs: 5.5, md: 10 },
  },
} as const;
