import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Paysage vivant | OBI", robots: { index: false } };

export default function Test7() {
  return <>
    <ExplorationNavigation current="test7" />
    <Box sx={{ bgcolor: "#f5f6ec", color: "#2d4b32", fontFamily: "Georgia, serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ px: { xs: 3, md: 8 }, py: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 96 }} /><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ bgcolor: "#2d4b32", color: "#fff", px: 3, py: 1.5, borderRadius: 20, textDecoration: "none" }}>Faisons connaissance</Box></Box>
      <Box component="main">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" }, gap: 6, px: { xs: 3, md: 8 }, py: 8, alignItems: "center" }}>
          <Box><Box sx={{ fontFamily: "Arial", fontSize: 12, mb: 4 }}>INGÉNIERIE · ÉNERGIES · TERRITOIRES</Box><Typography component="h1" sx={{ fontSize: { xs: 48, md: 78 }, lineHeight: 1.08, fontWeight: 400 }}>Faire grandir<br />les énergies<br /><Box component="em" sx={{ color: "#637348" }}>du territoire.</Box></Typography><Typography sx={{ mt: 4, fontSize: 19, maxWidth: 430 }}>Chaleur, froid, géothermie : des réseaux pensés pour les lieux et les usages qu’ils relient.</Typography></Box>
          <Box sx={{ bgcolor: "#d8dfbb", minHeight: 380, borderRadius: "48% 48% 12% 48%", display: "flex", alignItems: "center", justifyContent: "center", p: 3 }}><Box component="img" src="/network-illustration.svg" alt="" sx={{ width: 1, maxHeight: 340, objectFit: "contain" }} /></Box>
        </Box>
        <Box component="section" sx={{ bgcolor: "#2d4b32", color: "#f5f6ec", textAlign: "center", p: { xs: 5, md: 10 } }}><Typography component="h2" sx={{ fontSize: { xs: 32, md: 48 }, fontWeight: 400 }}>Des études jusqu’au terrain,<br />la même équipe à vos côtés.</Typography><Typography sx={{ mt: 4, maxWidth: 640, mx: "auto", lineHeight: 1.9 }}>Créé en 2021, OBI fait de la proximité et de la continuité les fondations de son accompagnement.</Typography></Box>
        <Box component="section" sx={{ p: { xs: 3, md: 8 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 4 }}>{[["Comprendre", "Études de faisabilité et dimensionnement."], ["Dessiner", "Maîtrise d’œuvre et conception des ouvrages."], ["Accompagner", "Assistance à maîtrise d’ouvrage."], ["Construire", "Études d’exécution et suivi des travaux."]].map(([title, text], i) => <Box key={title} sx={{ borderTop: "1px solid #a4b091", py: 4 }}><Box sx={{ fontFamily: "Arial", fontSize: 12 }}>0{i + 1}</Box><Typography component="h2" sx={{ fontSize: 36, my: 2 }}>{title}</Typography><Typography>{text}</Typography></Box>)}</Box>
        <Box sx={{ px: { xs: 3, md: 8 }, pb: 6 }}><Typography component="h2" sx={{ fontSize: 30 }}>Ancrés dans les territoires</Typography><Typography sx={{ mt: 3 }}>Plateau de Saclay · Plaine Commune Énergie</Typography></Box>
      </Box>
      <Box component="footer" sx={{ bgcolor: "#d8dfbb", p: 6, textAlign: "center" }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: { xs: 20, md: 28 } }}>Et si nous parlions de votre projet ? ↗</Box></Box>
    </Box>
  </>;
}
