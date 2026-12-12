import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Portfolio bleu | OBI", robots: { index: false } };

export default function Test11() {
  return <>
    <ExplorationNavigation current="test11" />
    <Box sx={{ bgcolor: "#f6f8ff", color: "#123b9c", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 3, borderBottom: "1px solid #a4b6e3" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 100 }} /><Box component="a" href="#contact">Parlons de votre projet ↗</Box></Box>
      <Box component="main">
        <Box sx={{ px: { xs: 3, md: 7 }, py: 6, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 4 }}><Typography component="h1" sx={{ fontSize: { xs: 44, md: 72 }, lineHeight: 1.08, fontWeight: 700, letterSpacing: "-.05em" }}>L’ingénierie<br />se voit sur le terrain.</Typography><Typography sx={{ maxWidth: 330, fontSize: 18 }}>Réseaux de chaleur, de froid et géothermie. Des études aux ouvrages.</Typography></Box>
        <Box component="section" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.5fr 1fr" } }}>
          <Box sx={{ p: { xs: 4, md: 6 }, bgcolor: "#123b9c", color: "#fff", minHeight: 460, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Box sx={{ fontSize: 12 }}>01 / RÉSEAUX DE CHALEUR</Box><Box component="img" src="/network-illustration.svg" alt="" sx={{ width: 1, height: 250, objectFit: "contain" }} /><Box><Typography component="h2" sx={{ fontSize: 38 }}>Plateau de Saclay</Typography><Typography sx={{ mt: 2 }}>Extension et rénovation des réseaux et sous-stations.</Typography></Box></Box>
          <Box sx={{ p: { xs: 4, md: 6 }, bgcolor: "#c7d9ff", minHeight: 460, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Box sx={{ fontSize: 12 }}>02 / MAÎTRISE D’ŒUVRE</Box><Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, my: 5 }}>{[70, 130, 110, 180].map((height, i) => <Box key={i} sx={{ height, bgcolor: i % 2 ? "#779cd6" : "#123b9c", alignSelf: "end" }} />)}</Box><Box><Typography component="h2" sx={{ fontSize: 34 }}>Plaine Commune Énergie</Typography><Typography sx={{ mt: 2 }}>Missions de maîtrise d’œuvre sur les réseaux de chaleur.</Typography></Box></Box>
        </Box>
        <Box component="section" sx={{ p: { xs: 3, md: 7 }, py: 8, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 2fr" }, gap: 5 }}><Typography component="h2" sx={{ fontSize: 36 }}>Ce que nous<br />mettons en œuvre.</Typography><Box>{["Études de faisabilité", "Maîtrise d’œuvre", "Assistance à maîtrise d’ouvrage", "Études d’exécution"].map(title => <Typography key={title} component="h3" sx={{ fontSize: 25, py: 3, borderBottom: "1px solid #a4b6e3" }}>{title}</Typography>)}</Box></Box>
      </Box>
      <Box component="footer" id="contact" sx={{ bgcolor: "#123b9c", color: "#fff", p: { xs: 4, md: 7 } }}><Typography component="h2" sx={{ fontSize: 40 }}>Votre projet pourrait être le prochain.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com →</Box></Box>
    </Box>
  </>;
}
