import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Plan technique | OBI", robots: { index: false } };

export default function Test2() {
  const steps = [
    ["01", "ANALYSER", "Études de faisabilité : comprendre le territoire et dimensionner le réseau."],
    ["02", "CONCEVOIR", "Maîtrise d’œuvre : définir les ouvrages et préparer les consultations."],
    ["03", "ACCOMPAGNER", "Assistance à maîtrise d’ouvrage : éclairer les décisions."],
    ["04", "RÉALISER", "Études d’exécution et suivi des travaux jusqu’à leur réception."],
  ];
  return <>
    <ExplorationNavigation current="test2" />
    <Box sx={{ bgcolor: "#102c4b", color: "#e7f3ff", fontFamily: "'Courier New', monospace", backgroundImage: "linear-gradient(#ffffff08 1px, transparent 1px), linear-gradient(90deg, #ffffff08 1px, transparent 1px)", backgroundSize: "40px 40px", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: { xs: 3, md: 5 }, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #87b4d7" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 88, bgcolor: "#fff", p: 1 }} /><Box sx={{ fontSize: 12 }}>BUREAU D’ÉTUDES / PARIS<br />CHALEUR · FROID · GÉOTHERMIE</Box></Box>
      <Box component="main" sx={{ p: { xs: 3, md: 6 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 5, alignItems: "center", py: 6 }}>
          <Box><Box sx={{ color: "#83dce8", mb: 3 }}>FIG. 01 / LE RÉSEAU COMME SYSTÈME</Box><Typography component="h1" sx={{ fontSize: { xs: 40, md: 66 }, lineHeight: 1.1, fontWeight: 700 }}>De la centrale<br />au territoire.</Typography><Typography sx={{ mt: 4, maxWidth: 430, color: "#bad3e9" }}>Conception, dimensionnement et suivi de réalisation de vos réseaux énergétiques.</Typography></Box>
          <Box sx={{ border: "1px solid #83dce8", minHeight: 340, position: "relative", p: 3 }}>
            <Box sx={{ fontSize: 11 }}>SCHÉMA DE PRINCIPE / NON CONTRACTUEL</Box>
            <Box component="img" src="/network-illustration.svg" alt="" sx={{ width: 1, height: 290, objectFit: "contain" }} />
            <Box sx={{ position: "absolute", bottom: 20, right: 20, color: "#83dce8", fontSize: 12 }}>RÉSEAU → SOUS-STATIONS</Box>
          </Box>
        </Box>
        <Box component="section" sx={{ borderTop: "1px solid #87b4d7" }}>{steps.map(([number, title, text]) => <Box key={number} sx={{ display: "grid", gridTemplateColumns: { xs: "50px 1fr", md: "80px 1fr 2fr" }, gap: 3, py: 4, borderBottom: "1px solid #ffffff30" }}><Box sx={{ color: "#83dce8" }}>{number}</Box><Typography component="h2" sx={{ fontSize: 20 }}>{title}</Typography><Typography sx={{ gridColumn: { xs: "2", md: "auto" }, color: "#bad3e9" }}>{text}</Typography></Box>)}</Box>
        <Box sx={{ py: 6, display: "flex", gap: 3, flexWrap: "wrap" }}>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Box key={title} sx={{ border: "1px dashed #87b4d7", p: 3 }}>{title} / RÉFÉRENCE</Box>)}</Box>
      </Box>
      <Box component="footer" sx={{ p: { xs: 3, md: 6 }, bgcolor: "#83dce8", color: "#102c4b" }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: { xs: 18, md: 28 }, fontWeight: 700 }}>INITIER UN PROJET → contact@bleu-ing.com</Box></Box>
    </Box>
  </>;
}
