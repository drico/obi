import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Atlas des territoires | OBI", robots: { index: false } };

export default function Test13() {
  return <>
    <ExplorationNavigation current="test13" />
    <Box sx={{ bgcolor: "#ecebe0", color: "#354e4b", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ px: 4, py: 3, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #aab6a8" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 96 }} /><Box component="a" href="#contact">Votre territoire ↗</Box></Box>
      <Box component="main">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.4fr" } }}>
          <Box sx={{ p: { xs: 4, md: 7 } }}><Box sx={{ fontSize: 12, mb: 5 }}>ATLAS OBI / RÉSEAUX ÉNERGÉTIQUES</Box><Typography component="h1" sx={{ fontSize: { xs: 44, md: 64 }, lineHeight: 1.1, fontWeight: 700 }}>Chaque réseau<br />commence<br />par un lieu.</Typography><Typography sx={{ mt: 4, lineHeight: 1.8 }}>Nous analysons les territoires et leurs usages pour concevoir des réseaux de chaleur, de froid et de géothermie adaptés au terrain.</Typography><Box sx={{ mt: 6 }}>{["Chauffage urbain", "Climatisation urbaine", "Géothermie"].map((title, i) => <Box key={title} sx={{ py: 2, borderTop: "1px solid #aab6a8", display: "flex", gap: 3 }}><Box sx={{ fontSize: 12 }}>0{i + 1}</Box>{title}</Box>)}</Box></Box>
          <Box sx={{ minHeight: 520, position: "relative", bgcolor: "#d6dfcc", overflow: "hidden", backgroundImage: "repeating-linear-gradient(35deg, transparent, transparent 70px, #7d9a891c 72px, transparent 74px)" }}>
            <Box sx={{ position: "absolute", left: "20%", top: "12%", width: .48, height: .7, bgcolor: "#afc6b7", borderRadius: "47% 15% 50% 20%", transform: "rotate(20deg)" }} />
            <Box sx={{ position: "absolute", left: "7%", top: "45%", width: .9, height: 3, bgcolor: "#617f71", transform: "rotate(-25deg)" }} />
            {[["Plateau de Saclay", "18%", "32%"], ["Plaine Commune", "48%", "64%"]].map(([title, top, left]) => <Box key={title} sx={{ position: "absolute", top, left, maxWidth: 190, bgcolor: "#fff", p: 2, boxShadow: 2, borderLeft: "4px solid #354e4b" }}><Box sx={{ fontSize: 10 }}>RÉFÉRENCE</Box><Typography sx={{ fontWeight: 700, fontSize: 15 }}>{title}</Typography></Box>)}
            <Box sx={{ position: "absolute", bottom: 20, left: 24, fontSize: 11 }}>ILLUSTRATION DES TERRITOIRES · NON GÉOGRAPHIQUE</Box>
          </Box>
        </Box>
        <Box component="section" sx={{ p: { xs: 4, md: 7 }, bgcolor: "#fff" }}><Typography component="h2" sx={{ fontSize: 36, mb: 4 }}>Du territoire à l’ouvrage.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" }, gap: 4 }}>{["Faisabilité", "Maîtrise d’œuvre", "Assistance à maîtrise d’ouvrage", "Exécution"].map(title => <Box key={title} sx={{ borderTop: "2px solid #354e4b", pt: 3 }}><Typography component="h3" sx={{ fontSize: 23 }}>{title}</Typography></Box>)}</Box></Box>
      </Box>
      <Box component="footer" id="contact" sx={{ bgcolor: "#354e4b", color: "#fff", p: { xs: 4, md: 7 } }}><Typography component="h2" sx={{ fontSize: 36 }}>Quel est votre terrain de projet ?</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com</Box></Box>
    </Box>
  </>;
}
