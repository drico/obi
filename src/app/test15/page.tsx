import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Essentiel | OBI", robots: { index: false } };

export default function Test15() {
  return <>
    <ExplorationNavigation current="test15" />
    <Box sx={{ bgcolor: "#faf9f5", color: "#333f3e", fontFamily: "'Trebuchet MS', sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" }, px: { xs: 3, md: 10 } }}>
      <Box component="header" sx={{ py: 4, display: "flex", justifyContent: "space-between", alignItems: "center" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 90 }} /><Box sx={{ fontSize: 12 }}>Ouvrage Bleu Ingénierie · Paris</Box></Box>
      <Box component="main" sx={{ maxWidth: 1000, mx: "auto" }}>
        <Box sx={{ pt: { xs: 10, md: 16 }, pb: { xs: 10, md: 16 } }}><Typography component="h1" sx={{ fontSize: { xs: 44, md: 78 }, fontWeight: 400, lineHeight: 1.15, letterSpacing: "-.04em" }}>Faire circuler l’énergie.<br /><Box component="span" sx={{ color: "#6f8880" }}>Simplement. Durablement.</Box></Typography><Typography sx={{ mt: 6, maxWidth: 460, fontSize: 18, lineHeight: 1.9 }}>Nous concevons des réseaux de chaleur, de froid et de géothermie. Nous accompagnons leur réalisation. Nous restons à vos côtés.</Typography></Box>
        <Box component="section" sx={{ borderTop: "1px solid #d2d8d1", py: 7, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 2fr" }, gap: 5 }}><Box sx={{ fontSize: 12 }}>01 / NOS MISSIONS</Box><Box>{["Études de faisabilité", "Maîtrise d’œuvre", "Assistance à maîtrise d’ouvrage", "Études d’exécution"].map(title => <Typography key={title} component="h2" sx={{ fontSize: 27, mb: 3, fontWeight: 400 }}>{title}</Typography>)}</Box></Box>
        <Box component="section" sx={{ borderTop: "1px solid #d2d8d1", py: 7, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 2fr" }, gap: 5 }}><Box sx={{ fontSize: 12 }}>02 / NOTRE APPROCHE</Box><Typography sx={{ fontSize: 22, lineHeight: 1.8 }}>Une équipe engagée du début à la fin. Les ingénieurs qui participent aux études restent impliqués pendant les travaux.</Typography></Box>
        <Box component="section" sx={{ borderTop: "1px solid #d2d8d1", py: 7, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 2fr" }, gap: 5 }}><Box sx={{ fontSize: 12 }}>03 / RÉFÉRENCES</Box><Box><Typography sx={{ fontSize: 25 }}>Plateau de Saclay</Typography><Typography sx={{ fontSize: 25, mt: 3 }}>Plaine Commune Énergie</Typography></Box></Box>
      </Box>
      <Box component="footer" sx={{ py: 9, borderTop: "1px solid #d2d8d1" }}><Typography component="h2" sx={{ fontSize: 36, fontWeight: 400 }}>Commençons par une conversation.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 4, fontSize: 18 }}>contact@bleu-ing.com ↗</Box></Box>
    </Box>
  </>;
}
