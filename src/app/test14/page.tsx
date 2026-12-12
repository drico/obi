import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Institutionnel | OBI", robots: { index: false } };

export default function Test14() {
  return <>
    <ExplorationNavigation current="test14" />
    <Box sx={{ bgcolor: "#fff", color: "#173b5c", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ maxWidth: 1240, mx: "auto", px: 3, py: 3, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 3, flexWrap: "wrap" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 105 }} /><Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, fontSize: 14 }}><Box component="a" href="#expertise">Expertise</Box><Box component="a" href="#references">Références</Box><Box component="a" href="mailto:contact@bleu-ing.com">Contact</Box></Box></Box>
      <Box component="main">
        <Box sx={{ bgcolor: "#173b5c", color: "#fff", display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" } }}>
          <Box sx={{ p: { xs: 4, md: 8 } }}><Box sx={{ fontSize: 12, mb: 3 }}>BUREAU D’ÉTUDES TECHNIQUES</Box><Typography component="h1" sx={{ fontSize: { xs: 42, md: 62 }, fontWeight: 700, lineHeight: 1.12 }}>L’ingénierie des réseaux au service des territoires.</Typography><Typography sx={{ mt: 4, fontSize: 18, color: "#c6dcec" }}>Une expertise dédiée aux réseaux de chaleur, de froid et de géothermie, des études à la réception des ouvrages.</Typography><Box component="a" href="#expertise" sx={{ display: "inline-block", mt: 5, bgcolor: "#fff", color: "#173b5c", px: 3, py: 2, textDecoration: "none" }}>Découvrir notre expertise →</Box></Box>
          <Box sx={{ bgcolor: "#2d6688", display: "flex", alignItems: "center", justifyContent: "center", p: 4 }}><Box component="img" src="/network-illustration.svg" alt="" sx={{ width: 1, maxHeight: 430 }} /></Box>
        </Box>
        <Box component="section" id="expertise" sx={{ maxWidth: 1240, mx: "auto", px: 3, py: 8 }}><Typography component="h2" sx={{ fontSize: 36, mb: 3 }}>Un partenaire pour chaque étape.</Typography><Typography sx={{ maxWidth: 650, lineHeight: 1.8, mb: 5 }}>Aménageurs, exploitants, agglomérations ou communes : OBI accompagne les projets avec rigueur et réactivité.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: 3 }}>{[["Études de faisabilité", "Analyser, tracer et dimensionner."], ["Maîtrise d’œuvre", "Concevoir et suivre les travaux."], ["Assistance à maîtrise d’ouvrage", "Accompagner les décisions."], ["Études d’exécution", "Préparer la réalisation."]].map(([title, text]) => <Box key={title} sx={{ bgcolor: "#edf3f7", p: 3, borderTop: "4px solid #2d6688" }}><Typography component="h3" sx={{ fontSize: 22, mb: 2 }}>{title}</Typography><Typography sx={{ fontSize: 14 }}>{text}</Typography></Box>)}</Box></Box>
        <Box component="section" id="references" sx={{ bgcolor: "#edf3f7", px: { xs: 3, md: 8 }, py: 7 }}><Typography component="h2" sx={{ fontSize: 36 }}>Des références ancrées dans les territoires.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 4, mt: 4 }}>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Box key={title} sx={{ bgcolor: "#fff", p: 4 }}><Typography component="h3" sx={{ fontSize: 28 }}>{title}</Typography><Typography sx={{ mt: 2 }}>Réseaux de chaleur et maîtrise d’œuvre.</Typography></Box>)}</Box></Box>
      </Box>
      <Box component="footer" sx={{ bgcolor: "#173b5c", color: "#fff", p: 5, textAlign: "center" }}><Typography component="h2" sx={{ fontSize: 30 }}>Parlons de votre projet.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com ↗</Box></Box>
    </Box>
  </>;
}
