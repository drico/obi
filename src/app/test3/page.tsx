import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Journal de territoire | OBI", robots: { index: false } };

export default function Test3() {
  return <>
    <ExplorationNavigation current="test3" />
    <Box sx={{ bgcolor: "#f5eee1", color: "#392d28", fontFamily: "Georgia, serif", "& .MuiTypography-root": { fontFamily: "inherit" }, px: { xs: 3, md: 8 } }}>
      <Box component="header" sx={{ py: 4, textAlign: "center", borderBottom: "4px double #392d28" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 90 }} /><Typography sx={{ mt: 2, fontSize: 12, letterSpacing: ".2em" }}>LE JOURNAL DES ÉNERGIES ET DES TERRITOIRES</Typography></Box>
      <Box component="main">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" }, gap: 6, py: 7 }}>
          <Box><Box sx={{ fontSize: 13, mb: 3 }}>À LA UNE · OUVRAGE BLEU INGÉNIERIE</Box><Typography component="h1" sx={{ fontSize: { xs: 48, md: 88 }, lineHeight: 1.05 }}>L’énergie est<br /><Box component="em" sx={{ color: "#9d4c32" }}>une histoire<br />de territoire.</Box></Typography><Typography sx={{ mt: 4, fontSize: 21, maxWidth: 550 }}>Derrière chaque réseau, il y a des usages, des lieux et des défis à comprendre.</Typography></Box>
          <Box sx={{ borderLeft: { md: "1px solid #a89887" }, pl: { md: 5 } }}><Typography component="h2" sx={{ fontSize: 27 }}>Le bureau</Typography><Typography sx={{ mt: 3, fontSize: 17, lineHeight: 1.9 }}>Créé en 2021, OBI accompagne les projets de réseaux de chaleur, de froid et de géothermie. Nos ingénieurs restent impliqués des premières études jusqu’au terrain.</Typography><Box sx={{ my: 4, borderTop: "1px solid #a89887" }} /><Typography component="h2" sx={{ fontSize: 27 }}>Notre conviction</Typography><Typography sx={{ mt: 2, fontStyle: "italic", fontSize: 23 }}>« La proximité fait toute la différence. »</Typography></Box>
        </Box>
        <Box component="section" sx={{ borderTop: "4px double #392d28", py: 5 }}><Typography component="h2" sx={{ fontSize: 38, mb: 4 }}>Quatre façons d’avancer ensemble.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: 4 }}>{[["Étudier", "Faisabilité, tracés et dimensionnement."], ["Concevoir", "Maîtrise d’œuvre et consultations."], ["Conseiller", "Assistance aux maîtres d’ouvrage."], ["Réaliser", "Études d’exécution et suivi des travaux."]].map(([title, text]) => <Box key={title}><Typography component="h3" sx={{ fontSize: 26, color: "#9d4c32" }}>{title}</Typography><Typography sx={{ mt: 2, lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box></Box>
        <Box component="section" sx={{ py: 5, borderTop: "1px solid #a89887", display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 4 }}>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Box key={title}><Box sx={{ fontSize: 12 }}>CARNET DE RÉFÉRENCES</Box><Typography component="h2" sx={{ mt: 2, fontSize: 34 }}>{title}</Typography><Typography sx={{ mt: 2 }}>Réseaux de chaleur, ouvrages et sous-stations.</Typography></Box>)}</Box>
      </Box>
      <Box component="footer" sx={{ py: 5, borderTop: "4px double #392d28", textAlign: "center" }}><Typography component="h2" sx={{ fontSize: 32 }}>Écrivons le prochain chapitre.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 2 }}>contact@bleu-ing.com</Box></Box>
    </Box>
  </>;
}
