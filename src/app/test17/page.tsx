import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Duo énergétique | OBI", robots: { index: false } };

export default function Test17() {
  return <>
    <ExplorationNavigation current="test17" />
    <Box sx={{ bgcolor: "#fff", color: "#1f3545", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 96 }} /><Box component="a" href="mailto:contact@bleu-ing.com">Un projet en tête ? ↗</Box></Box>
      <Box component="main">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
          <Box sx={{ bgcolor: "#efb08a", p: { xs: 4, md: 7 }, minHeight: 450, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Box sx={{ fontSize: 12 }}>01 / LA CHALEUR</Box><Typography component="h1" sx={{ fontSize: { xs: 48, md: 80 }, lineHeight: 1, fontWeight: 700, letterSpacing: "-.05em" }}>Chauffer.<br />Relier.<br />Avancer.</Typography><Typography sx={{ mt: 4, maxWidth: 350 }}>Des réseaux de chaleur conçus au plus près des territoires et de leurs usages.</Typography></Box>
          <Box sx={{ bgcolor: "#1f3545", color: "#c7e7f5", p: { xs: 4, md: 7 }, minHeight: 450, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Box sx={{ fontSize: 12 }}>02 / LE FROID</Box><Typography component="h2" sx={{ fontSize: { xs: 48, md: 80 }, lineHeight: 1, fontWeight: 700, letterSpacing: "-.05em" }}>Rafraîchir.<br />Concevoir.<br />Accompagner.</Typography><Typography sx={{ mt: 4, maxWidth: 350 }}>Une ingénierie dédiée aux réseaux de froid, de la conception à la réalisation.</Typography></Box>
        </Box>
        <Box sx={{ bgcolor: "#e8ece2", px: { xs: 4, md: 7 }, py: 4, display: "flex", gap: 3, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}><Typography component="h2" sx={{ fontSize: 28 }}>Et sous nos pieds, la géothermie.</Typography><Typography>Trois domaines. Une même équipe.</Typography></Box>
        <Box component="section" sx={{ px: { xs: 4, md: 7 }, py: 8 }}><Typography component="h2" sx={{ fontSize: 38, mb: 4 }}>La même exigence, partout.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 5 }}>{[["01", "Études de faisabilité"], ["02", "Maîtrise d’œuvre"], ["03", "Assistance à maîtrise d’ouvrage"], ["04", "Études d’exécution"]].map(([number, title]) => <Box key={number} sx={{ display: "flex", gap: 3, borderTop: "2px solid #1f3545", pt: 3 }}><Box sx={{ fontSize: 22 }}>{number}</Box><Typography component="h3" sx={{ fontSize: 25 }}>{title}</Typography></Box>)}</Box></Box>
        <Box component="section" sx={{ bgcolor: "#f1f4f6", p: { xs: 4, md: 7 } }}><Typography component="h2" sx={{ fontSize: 32 }}>Des ouvrages qui nous relient.</Typography><Typography sx={{ fontSize: 23, mt: 4 }}>Plateau de Saclay · Plaine Commune Énergie</Typography></Box>
      </Box>
      <Box component="footer" sx={{ p: 6, textAlign: "center" }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: 26 }}>Faisons circuler votre projet →</Box></Box>
    </Box>
  </>;
}
