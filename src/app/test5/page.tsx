import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Immersion nocturne | OBI", robots: { index: false } };

export default function Test5() {
  return <>
    <ExplorationNavigation current="test5" />
    <Box sx={{ bgcolor: "#080e1b", color: "#f0f4ff", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 88, bgcolor: "#fff", p: 1, borderRadius: 1 }} /><Box component="a" href="#missions" sx={{ fontSize: 13 }}>Explorer notre approche ↓</Box></Box>
      <Box component="main">
        <Box sx={{ py: { xs: 8, md: 14 }, px: 3, textAlign: "center", background: "radial-gradient(ellipse at 50% 60%, #153457 0%, transparent 65%)", position: "relative" }}>
          <Box sx={{ width: { xs: 240, md: 420 }, height: { xs: 240, md: 420 }, border: "1px solid #7be2ed50", borderRadius: "50%", position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", boxShadow: "0 0 80px #36a7bc20", pointerEvents: "none" }} />
          <Box sx={{ position: "relative" }}><Box sx={{ color: "#7be2ed", fontSize: 12, letterSpacing: ".2em", mb: 4 }}>L’ÉNERGIE PREND UNE NOUVELLE DIRECTION</Box><Typography component="h1" sx={{ fontSize: { xs: 48, md: 100 }, fontWeight: 700, letterSpacing: "-.06em", lineHeight: 1 }}>Invisible.<br /><Box component="span" sx={{ color: "#7be2ed" }}>Essentielle.</Box></Typography><Typography sx={{ mt: 5, mx: "auto", maxWidth: 470, color: "#a9b9d1", fontSize: 18 }}>Sous nos villes, les réseaux font circuler l’énergie. Nous leur donnons forme.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 4, px: 4, py: 2, borderRadius: 20, bgcolor: "#7be2ed", color: "#080e1b", textDecoration: "none" }}>Connectons votre projet ↗</Box></Box>
        </Box>
        <Box id="missions" component="section" sx={{ px: { xs: 3, md: 8 }, py: 7 }}><Typography component="h2" sx={{ fontSize: 34, mb: 5 }}>Une expertise. Toute la chaîne.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" }, gap: 3 }}>{["Faisabilité", "Maîtrise d’œuvre", "Assistance à maîtrise d’ouvrage", "Exécution"].map((title, i) => <Box key={title} sx={{ borderTop: "1px solid #7be2ed", py: 3 }}><Box sx={{ color: "#7be2ed", mb: 4 }}>0{i + 1}</Box><Typography component="h3" sx={{ fontSize: 23 }}>{title}</Typography></Box>)}</Box></Box>
        <Box component="section" sx={{ bgcolor: "#111c2e", px: { xs: 3, md: 8 }, py: 7 }}><Typography component="h2" sx={{ fontSize: 34 }}>Sur le terrain.</Typography><Box sx={{ display: "flex", flexWrap: "wrap", gap: 4, mt: 4 }}>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Box key={title} sx={{ flex: "1 1 260px", p: 4, border: "1px solid #334860", borderRadius: 3 }}><Box sx={{ color: "#7be2ed", mb: 2 }}>RÉSEAUX DE CHALEUR</Box><Typography component="h3" sx={{ fontSize: 26 }}>{title}</Typography></Box>)}</Box></Box>
      </Box>
      <Box component="footer" sx={{ textAlign: "center", p: 6 }}><Box component="a" href="mailto:contact@bleu-ing.com">contact@bleu-ing.com</Box><Typography sx={{ mt: 2, fontSize: 12, color: "#a9b9d1" }}>OBI · Ouvrage Bleu Ingénierie · Paris</Typography></Box>
    </Box>
  </>;
}
