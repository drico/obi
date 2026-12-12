import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Manifeste | OBI", robots: { index: false } };

export default function Test20() {
  return <>
    <ExplorationNavigation current="test20" />
    <Box sx={{ bgcolor: "#f5f3ec", color: "#252525", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ px: { xs: 3, md: 7 }, py: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 96 }} /><Box component="a" href="#contact" sx={{ fontSize: 13, fontWeight: 700 }}>FAISONS AVANCER VOTRE PROJET ↗</Box></Box>
      <Box component="main">
        <Box sx={{ px: { xs: 3, md: 7 }, pt: 7, pb: 10 }}><Typography component="h1" sx={{ fontSize: { xs: 48, md: 108 }, lineHeight: .98, fontWeight: 900, letterSpacing: "-.06em" }}>L’énergie ne<br />s’arrête pas<br /><Box component="span" sx={{ color: "#aa4b2d" }}>au dessin.</Box></Typography><Typography sx={{ mt: 5, maxWidth: 570, fontSize: 23 }}>Nous non plus. OBI accompagne les réseaux de chaleur, de froid et de géothermie, des études jusqu’au terrain.</Typography></Box>
        <Box component="section" sx={{ bgcolor: "#252525", color: "#f5f3ec", px: { xs: 3, md: 7 }, py: 7 }}><Box sx={{ fontSize: 12, mb: 4 }}>01 / NOTRE CONVICTION</Box><Typography component="h2" sx={{ fontSize: { xs: 38, md: 68 }, fontWeight: 700, lineHeight: 1.08 }}>La proximité n’est pas un mot.<br />C’est une façon de travailler.</Typography><Typography sx={{ mt: 4, maxWidth: 590, lineHeight: 1.9 }}>Les ingénieurs qui participent aux études restent impliqués pendant les travaux. Nous gardons la connaissance du projet et facilitons les échanges entre ses acteurs.</Typography></Box>
        <Box component="section" sx={{ px: { xs: 3, md: 7 }, py: 8 }}><Box sx={{ fontSize: 12, mb: 4 }}>02 / NOS MISSIONS</Box>{["Étudier la faisabilité.", "Concevoir les ouvrages.", "Accompagner les maîtres d’ouvrage.", "Préparer l’exécution."].map((title, i) => <Box key={title} sx={{ display: "flex", alignItems: "baseline", gap: 3, py: 3, borderTop: "2px solid #252525" }}><Box sx={{ color: "#aa4b2d", fontSize: 16 }}>0{i + 1}</Box><Typography component="h3" sx={{ fontSize: { xs: 25, md: 42 }, fontWeight: 700 }}>{title}</Typography></Box>)}</Box>
        <Box component="section" sx={{ bgcolor: "#e5d9c8", px: { xs: 3, md: 7 }, py: 7 }}><Box sx={{ fontSize: 12, mb: 4 }}>03 / LA PREUVE PAR LES OUVRAGES</Box><Typography component="h2" sx={{ fontSize: { xs: 34, md: 56 }, lineHeight: 1.2 }}>Plateau de Saclay.<br />Plaine Commune Énergie.</Typography><Typography sx={{ mt: 4 }}>Des projets ancrés dans les territoires. Une même exigence de rigueur.</Typography></Box>
      </Box>
      <Box component="footer" id="contact" sx={{ bgcolor: "#aa4b2d", color: "#fff", px: { xs: 3, md: 7 }, py: 8 }}><Typography component="h2" sx={{ fontSize: { xs: 40, md: 70 }, fontWeight: 900 }}>Passons aux actes.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 4, fontSize: 20 }}>contact@bleu-ing.com ↗</Box></Box>
    </Box>
  </>;
}
