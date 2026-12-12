import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Bento | OBI", robots: { index: false } };

export default function Test4() {
  return <>
    <ExplorationNavigation current="test4" />
    <Box sx={{ bgcolor: "#edf0e9", color: "#183c31", p: { xs: 2, md: 5 }, fontFamily: "'Trebuchet MS', sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4 }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 96 }} /><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ bgcolor: "#183c31", color: "#fff", borderRadius: 20, px: 3, py: 2, textDecoration: "none" }}>Un projet ? ↗</Box></Box>
      <Box component="main" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 2.5 }}>
        <Box sx={{ gridColumn: { md: "span 2" }, bgcolor: "#d8eab9", borderRadius: 6, p: { xs: 4, md: 7 }, minHeight: 400 }}><Box sx={{ fontSize: 12, mb: 5 }}>OUVRAGE BLEU INGÉNIERIE · PARIS</Box><Typography component="h1" sx={{ fontSize: { xs: 48, md: 76 }, lineHeight: 1, fontWeight: 700, letterSpacing: "-.05em" }}>On relie.<br />Vous avancez.</Typography><Typography sx={{ mt: 4, maxWidth: 470, fontSize: 18 }}>Votre partenaire pour concevoir et réaliser les réseaux énergétiques des territoires.</Typography></Box>
        <Box sx={{ bgcolor: "#183c31", color: "#d8eab9", borderRadius: 6, p: 4, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Typography component="h2" sx={{ fontSize: 30 }}>Chaleur.<br />Froid.<br />Géothermie.</Typography><Box component="img" src="/network-illustration.svg" alt="" sx={{ width: 1, height: 180, objectFit: "contain" }} /><Box>Trois énergies. Une même exigence.</Box></Box>
        {[["01", "Études de faisabilité", "#fff"], ["02", "Maîtrise d’œuvre", "#c8dfd5"], ["03", "Assistance à maîtrise d’ouvrage", "#e9d2ba"]].map(([number, title, color]) => <Box key={number} component="section" sx={{ bgcolor: color, borderRadius: 6, p: 4, minHeight: 240, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Box>{number} ↗</Box><Typography component="h2" sx={{ fontSize: 27 }}>{title}</Typography></Box>)}
        <Box sx={{ bgcolor: "#e2dff1", borderRadius: 6, p: 4 }}><Typography component="h2" sx={{ fontSize: 27 }}>Études d’exécution</Typography><Typography sx={{ mt: 3 }}>Des études ciblées pour les entreprises chargées des travaux.</Typography></Box>
        <Box sx={{ gridColumn: { md: "span 2" }, bgcolor: "#fff", borderRadius: 6, p: 4 }}><Box sx={{ fontSize: 12, mb: 3 }}>DU CONCRET</Box><Typography component="h2" sx={{ fontSize: 30 }}>Plateau de Saclay · Plaine Commune Énergie</Typography><Typography sx={{ mt: 2 }}>Des projets ancrés dans les territoires.</Typography></Box>
      </Box>
      <Box component="footer" sx={{ mt: 3, borderRadius: 6, bgcolor: "#183c31", color: "#fff", p: 4 }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: 22 }}>Construisons la suite ensemble →</Box></Box>
    </Box>
  </>;
}
