import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Édition prestige | OBI", robots: { index: false } };

export default function Test9() {
  return <>
    <ExplorationNavigation current="test9" />
    <Box sx={{ bgcolor: "#fbf7f0", color: "#482938", fontFamily: "Georgia, serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ px: { xs: 3, md: 8 }, py: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 100 }} /><Box component="a" href="#contact" sx={{ fontSize: 13, letterSpacing: ".15em" }}>CONTACT</Box></Box>
      <Box component="main">
        <Box sx={{ bgcolor: "#482938", color: "#fbf7f0", px: { xs: 3, md: 8 }, pt: 9, pb: 14, textAlign: "center" }}><Box sx={{ fontSize: 12, letterSpacing: ".2em", mb: 5 }}>OUVRAGE BLEU INGÉNIERIE</Box><Typography component="h1" sx={{ fontSize: { xs: 48, md: 96 }, lineHeight: 1.08, fontWeight: 400 }}>L’art de relier<br /><Box component="em" sx={{ color: "#e7ba9c" }}>les énergies.</Box></Typography><Typography sx={{ fontSize: 19, maxWidth: 530, mx: "auto", mt: 5 }}>Une ingénierie de proximité, au service des projets de chaleur, de froid et de géothermie.</Typography></Box>
        <Box sx={{ mx: { xs: 3, md: 12 }, mt: -7, position: "relative", bgcolor: "#eadfce", p: { xs: 4, md: 6 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 4 }}>{["Rigueur", "Continuité", "Responsabilité"].map((title, i) => <Box key={title}><Box sx={{ fontSize: 12 }}>0{i + 1}</Box><Typography component="h2" sx={{ fontSize: 30, mt: 3 }}>{title}</Typography></Box>)}</Box>
        <Box component="section" sx={{ px: { xs: 3, md: 12 }, py: 9 }}><Typography component="h2" sx={{ fontSize: 42, mb: 5 }}>À chaque étape, une attention juste.</Typography>{[["Études de faisabilité", "Comprendre le territoire et définir les tracés."], ["Maîtrise d’œuvre", "Concevoir les ouvrages, préparer et suivre les travaux."], ["Assistance à maîtrise d’ouvrage", "Accompagner les décisions techniques et contractuelles."], ["Études d’exécution", "Réaliser les études ciblées pour les entreprises."]].map(([title, text]) => <Box key={title} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3, py: 4, borderTop: "1px solid #c9b7aa" }}><Typography component="h3" sx={{ fontSize: 26 }}>{title}</Typography><Typography sx={{ color: "#715c63", lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box>
        <Box component="section" sx={{ bgcolor: "#eadfce", px: { xs: 3, md: 12 }, py: 7 }}><Typography component="h2" sx={{ fontSize: 36 }}>Quelques ouvrages, une même exigence.</Typography><Typography sx={{ fontSize: 24, mt: 4 }}>Plateau de Saclay / Plaine Commune Énergie</Typography></Box>
      </Box>
      <Box component="footer" id="contact" sx={{ textAlign: "center", p: 7 }}><Typography component="h2" sx={{ fontSize: 36 }}>Donnons forme à votre projet.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com ↗</Box></Box>
    </Box>
  </>;
}
