import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Géométrie créative | OBI", robots: { index: false } };

export default function Test16() {
  return <>
    <ExplorationNavigation current="test16" />
    <Box sx={{ bgcolor: "#fff5ed", color: "#4e3372", fontFamily: "'Trebuchet MS', sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 100 }} /><Box component="a" href="#contact" sx={{ p: 2, bgcolor: "#4e3372", color: "#fff", borderRadius: 20, textDecoration: "none" }}>Créons des liens ↗</Box></Box>
      <Box component="main">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, alignItems: "center", gap: 5, p: { xs: 3, md: 7 } }}>
          <Box><Box sx={{ fontSize: 12, mb: 4 }}>LE TERRITOIRE EST NOTRE POINT DE DÉPART</Box><Typography component="h1" sx={{ fontSize: { xs: 48, md: 76 }, lineHeight: 1, fontWeight: 700, letterSpacing: "-.04em" }}>Connecter<br />les idées.<br /><Box component="span" sx={{ color: "#9a4b35" }}>Relier les lieux.</Box></Typography><Typography sx={{ fontSize: 18, mt: 5, maxWidth: 450 }}>L’ingénierie des réseaux de chaleur, de froid et de géothermie, avec une approche de proximité.</Typography></Box>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            <Box sx={{ aspectRatio: "1", bgcolor: "#e7bfd8", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 20 }}>CHALEUR</Box>
            <Box sx={{ aspectRatio: "1", bgcolor: "#a9c9ef", borderRadius: "0 50% 0 0", display: "grid", placeItems: "center", fontSize: 20 }}>FROID</Box>
            <Box sx={{ aspectRatio: "1", bgcolor: "#aacaab", borderRadius: "50% 0 0 0", display: "grid", placeItems: "center", fontSize: 18 }}>GÉOTHERMIE</Box>
            <Box sx={{ aspectRatio: "1", bgcolor: "#4e3372", color: "#fff5ed", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 52 }}>↗</Box>
          </Box>
        </Box>
        <Box component="section" sx={{ bgcolor: "#ede2f4", p: { xs: 3, md: 7 } }}><Typography component="h2" sx={{ fontSize: 40, mb: 5 }}>De l’idée à l’ouvrage.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" }, gap: 3 }}>{["Étudier la faisabilité", "Assurer la maîtrise d’œuvre", "Accompagner le maître d’ouvrage", "Préparer l’exécution"].map((title, i) => <Box key={title} sx={{ bgcolor: "#fff5ed", p: 3, borderRadius: i % 2 ? "32px 0" : "0 32px", minHeight: 220 }}><Box sx={{ fontSize: 32, mb: 5 }}>0{i + 1}</Box><Typography component="h3" sx={{ fontSize: 22 }}>{title}</Typography></Box>)}</Box></Box>
        <Box component="section" sx={{ p: { xs: 3, md: 7 } }}><Typography component="h2" sx={{ fontSize: 36 }}>Les liens prennent forme.</Typography><Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mt: 4 }}>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Box key={title} sx={{ p: 3, border: "1px solid #4e3372", borderRadius: 20 }}>{title} ↗</Box>)}</Box></Box>
      </Box>
      <Box component="footer" id="contact" sx={{ bgcolor: "#4e3372", color: "#fff", p: 6, textAlign: "center" }}><Typography component="h2" sx={{ fontSize: 38 }}>Votre projet, notre prochain lien.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com</Box></Box>
    </Box>
  </>;
}
