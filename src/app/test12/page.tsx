import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Le fil du projet | OBI", robots: { index: false } };

export default function Test12() {
  const steps = [
    ["Écouter le territoire", "Études de faisabilité", "Comprendre les usages, analyser les contraintes et définir les tracés."],
    ["Dessiner le réseau", "Maîtrise d’œuvre", "Concevoir les ouvrages et préparer les consultations."],
    ["Éclairer les décisions", "Assistance à maîtrise d’ouvrage", "Accompagner les choix techniques, contractuels et organisationnels."],
    ["Faire aboutir l’ouvrage", "Études d’exécution", "Réaliser les études ciblées et rester présents pendant les travaux."],
  ];
  return <>
    <ExplorationNavigation current="test12" />
    <Box sx={{ bgcolor: "#f9f3eb", color: "#493b31", fontFamily: "'Trebuchet MS', sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 96 }} /><Box sx={{ fontSize: 12 }}>DES PREMIÈRES ÉTUDES À LA RÉCEPTION</Box></Box>
      <Box component="main" sx={{ maxWidth: 1100, mx: "auto", px: { xs: 3, md: 6 } }}>
        <Box sx={{ py: 7 }}><Box sx={{ color: "#a65335", fontSize: 13, mb: 4 }}>LA MÉTHODE OBI</Box><Typography component="h1" sx={{ fontSize: { xs: 44, md: 74 }, fontWeight: 700, lineHeight: 1.08 }}>Un projet n’est pas<br />une ligne droite.<br />Nous gardons le fil.</Typography><Typography sx={{ fontSize: 19, mt: 4, maxWidth: 620 }}>Chaleur, froid et géothermie : quatre étapes pour avancer avec une équipe qui connaît votre projet.</Typography></Box>
        <Box component="section" sx={{ mb: 7 }}>{steps.map(([title, mission, text], i) => <Box key={title} sx={{ display: "grid", gridTemplateColumns: { xs: "50px 1fr", md: "110px 1fr" }, gap: { xs: 2, md: 5 } }}>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}><Box sx={{ width: { xs: 44, md: 72 }, height: { xs: 44, md: 72 }, bgcolor: "#a65335", color: "#fff", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 24 }}>{i + 1}</Box><Box sx={{ width: 2, bgcolor: "#d2ab94", flex: 1 }} /></Box>
          <Box sx={{ pb: 7, pt: 1 }}><Box sx={{ fontSize: 12, color: "#a65335", mb: 2 }}>{mission.toUpperCase()}</Box><Typography component="h2" sx={{ fontSize: { xs: 28, md: 40 } }}>{title}</Typography><Typography sx={{ mt: 3, maxWidth: 600, lineHeight: 1.8 }}>{text}</Typography></Box>
        </Box>)}</Box>
        <Box component="section" sx={{ bgcolor: "#ead8c7", p: 5, borderRadius: 3, mb: 7 }}><Typography component="h2" sx={{ fontSize: 32 }}>La continuité, en pratique.</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>Les ingénieurs qui participent aux études restent impliqués pendant les travaux. Cette connaissance du projet facilite les échanges entre tous les acteurs.</Typography><Typography sx={{ mt: 4 }}>Références : Plateau de Saclay · Plaine Commune Énergie</Typography></Box>
      </Box>
      <Box component="footer" sx={{ bgcolor: "#493b31", color: "#fff", p: 6, textAlign: "center" }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: 26 }}>Parlons de la première étape →</Box></Box>
    </Box>
  </>;
}
