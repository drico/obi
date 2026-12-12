import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Système connecté | OBI", robots: { index: false } };

export default function Test19() {
  return <>
    <ExplorationNavigation current="test19" />
    <Box sx={{ bgcolor: "#eff8f7", color: "#164c50", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 96 }} /><Box component="a" href="mailto:contact@bleu-ing.com">Connecter votre projet ↗</Box></Box>
      <Box component="main">
        <Box sx={{ px: { xs: 3, md: 8 }, pt: 6, pb: 8, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 6, alignItems: "center" }}>
          <Box><Box sx={{ fontSize: 12, mb: 4, color: "#326f74" }}>UNE INGÉNIERIE DE SYSTÈME</Box><Typography component="h1" sx={{ fontSize: { xs: 44, md: 72 }, lineHeight: 1.05, fontWeight: 700 }}>Tout est lié.<br />Nous pensons<br />l’ensemble.</Typography><Typography sx={{ mt: 4, fontSize: 19 }}>Des sources d’énergie aux usages, OBI conçoit des réseaux cohérents et accompagne leur réalisation.</Typography></Box>
          <Box sx={{ maxWidth: 450, width: 1, mx: "auto", aspectRatio: "1", borderRadius: "50%", border: "1px solid #9cbcb9", position: "relative", display: "grid", placeItems: "center" }}>
            <Box sx={{ position: "absolute", width: .65, height: .65, border: "1px solid #9cbcb9", borderRadius: "50%" }} />
            <Box sx={{ bgcolor: "#164c50", color: "#fff", width: 110, height: 110, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 28 }}>OBI</Box>
            {[["CHALEUR", "4%", "36%"], ["FROID", "67%", "3%"], ["GÉOTHERMIE", "67%", "62%"]].map(([title, top, left]) => <Box key={title} sx={{ position: "absolute", top, left, bgcolor: "#fff", border: "1px solid #9cbcb9", borderRadius: 20, p: 2, fontSize: 11 }}>{title}</Box>)}
          </Box>
        </Box>
        <Box component="section" sx={{ px: { xs: 3, md: 8 }, py: 7, bgcolor: "#164c50", color: "#fff" }}><Typography component="h2" sx={{ fontSize: 36, mb: 5 }}>Quatre expertises, un continuum.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" }, gap: 4 }}>{[["Faisabilité", "Tracés et dimensionnement"], ["Maîtrise d’œuvre", "Conception et suivi"], ["Assistance à maîtrise d’ouvrage", "Décisions et coordination"], ["Exécution", "Études pour les entreprises"]].map(([title, text], i) => <Box key={title} sx={{ borderTop: "2px solid #97dbd2", pt: 3 }}><Box sx={{ color: "#97dbd2", mb: 4 }}>0{i + 1} →</Box><Typography component="h3" sx={{ fontSize: 23 }}>{title}</Typography><Typography sx={{ mt: 2, color: "#c4dedc", fontSize: 14 }}>{text}</Typography></Box>)}</Box></Box>
        <Box component="section" sx={{ px: { xs: 3, md: 8 }, py: 8 }}><Typography component="h2" sx={{ fontSize: 34 }}>Le système à l’épreuve du terrain.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 4, mt: 5 }}>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Box key={title} sx={{ bgcolor: "#fff", borderRadius: 3, p: 4, border: "1px solid #c1d8d5" }}><Typography component="h3" sx={{ fontSize: 27 }}>{title}</Typography><Typography sx={{ mt: 2 }}>Réseaux de chaleur et ouvrages associés.</Typography></Box>)}</Box></Box>
      </Box>
      <Box component="footer" sx={{ p: 6, borderTop: "1px solid #9cbcb9", textAlign: "center" }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: 24 }}>Relions vos enjeux à une solution →</Box></Box>
    </Box>
  </>;
}
