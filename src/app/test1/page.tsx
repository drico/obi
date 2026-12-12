import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Grille suisse | OBI", robots: { index: false } };

export default function Test1() {
  return <>
    <ExplorationNavigation current="test1" />
    <Box sx={{ bgcolor: "#f6f5f0", color: "#202020", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ mx: { xs: 3, md: 8 }, py: 3, borderBottom: "2px solid #202020", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 100 }} />
        <Box component="a" href="#contact" sx={{ fontSize: 13 }}>PARIS · PARLONS DE VOTRE PROJET ↗</Box>
      </Box>
      <Box component="main" sx={{ px: { xs: 3, md: 8 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 3fr" }, gap: 4, py: { xs: 7, md: 12 } }}>
          <Box sx={{ fontSize: 12, pt: 2 }}>01 — OUVRAGE BLEU<br />INGÉNIERIE DES TERRITOIRES</Box>
          <Box>
            <Typography component="h1" sx={{ fontSize: { xs: 52, md: 112 }, fontWeight: 800, lineHeight: .95, letterSpacing: "-.07em" }}>L’énergie<br />a besoin<br /><Box component="span" sx={{ color: "#c03b29" }}>de liens.</Box></Typography>
            <Typography sx={{ mt: 5, maxWidth: 450, fontSize: 18 }}>Réseaux de chaleur, de froid et géothermie. Nous relions les énergies aux territoires.</Typography>
          </Box>
        </Box>
        <Box component="section" sx={{ borderTop: "2px solid #202020", display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" } }}>
          {["Études de faisabilité", "Maîtrise d’œuvre", "Assistance à maîtrise d’ouvrage", "Études d’exécution"].map((title, i) => <Box key={title} sx={{ py: 5, pr: 3, borderBottom: "1px solid #b9b9b2" }}><Box sx={{ color: "#c03b29", mb: 4, fontSize: 36 }}>0{i + 1}</Box><Typography component="h2" sx={{ fontSize: 22, fontWeight: 700 }}>{title}</Typography></Box>)}
        </Box>
        <Box component="section" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 3fr" }, gap: 4, py: 8 }}>
          <Box sx={{ fontSize: 12 }}>02 — RÉFÉRENCES</Box>
          <Box>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Typography key={title} component="h2" sx={{ py: 3, borderBottom: "1px solid #202020", fontSize: { xs: 30, md: 48 } }}>{title} ↗</Typography>)}</Box>
        </Box>
      </Box>
      <Box component="footer" id="contact" sx={{ bgcolor: "#c03b29", color: "#fff", px: { xs: 3, md: 8 }, py: 7 }}><Typography component="h2" sx={{ fontSize: { xs: 36, md: 64 }, fontWeight: 700 }}>Construisons la suite.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com ↗</Box></Box>
    </Box>
  </>;
}
