import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Brutalisme solaire | OBI", robots: { index: false } };

export default function Test8() {
  return <>
    <ExplorationNavigation current="test8" />
    <Box sx={{ bgcolor: "#f5df63", color: "#191919", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: 3, borderBottom: "3px solid #191919", display: "flex", justifyContent: "space-between", alignItems: "center" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 110, bgcolor: "#fff", p: 1 }} /><Box component="a" href="#missions" sx={{ fontWeight: 800 }}>NOS MISSIONS ↓</Box></Box>
      <Box component="main" sx={{ p: { xs: 3, md: 6 } }}>
        <Typography component="h1" sx={{ py: 5, fontSize: { xs: 50, md: 116 }, fontWeight: 900, lineHeight: .95, letterSpacing: "-.055em" }}>PAS DE VILLE<br />SANS RÉSEAU.</Typography>
        <Box sx={{ display: "flex", gap: 5, alignItems: "center", flexWrap: "wrap", mb: 8 }}><Typography sx={{ fontSize: 23, maxWidth: 580, fontWeight: 700 }}>Chaleur. Froid. Géothermie.<br />Nous concevons ce qui relie vos territoires.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ bgcolor: "#fff", border: "3px solid #191919", boxShadow: "6px 6px 0 #191919", px: 4, py: 3, textDecoration: "none", fontWeight: 800 }}>PARLONS CONCRET ↗</Box></Box>
        <Box component="section" id="missions" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 4 }}>{[["01", "ON ÉTUDIE.", "Faisabilité, dimensionnement, estimation des travaux."], ["02", "ON CONÇOIT.", "Maîtrise d’œuvre et préparation des consultations."], ["03", "ON CONSEILLE.", "Assistance technique et organisationnelle aux maîtres d’ouvrage."], ["04", "ON RÉALISE.", "Études d’exécution et accompagnement sur le terrain."]].map(([number, title, text]) => <Box key={number} sx={{ p: 4, bgcolor: "#fff", border: "3px solid #191919", boxShadow: "6px 6px 0 #191919" }}><Box sx={{ fontWeight: 800 }}>{number} /</Box><Typography component="h2" sx={{ mt: 4, fontSize: 32, fontWeight: 900 }}>{title}</Typography><Typography sx={{ mt: 2 }}>{text}</Typography></Box>)}</Box>
        <Box component="section" sx={{ py: 8 }}><Typography component="h2" sx={{ fontSize: 40, fontWeight: 900 }}>DU TERRAIN, PAS DU BLABLA.</Typography>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Typography key={title} sx={{ fontSize: 24, mt: 3, borderBottom: "3px solid #191919", pb: 2 }}>{title} ↗</Typography>)}</Box>
      </Box>
      <Box component="footer" sx={{ bgcolor: "#191919", color: "#f5df63", p: { xs: 3, md: 6 } }}><Typography component="h2" sx={{ fontSize: { xs: 32, md: 58 }, fontWeight: 900 }}>ON COMMENCE ?</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com</Box></Box>
    </Box>
  </>;
}
