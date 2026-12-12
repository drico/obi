import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Cabinet d’architecture | OBI", robots: { index: false } };

export default function Test6() {
  return <>
    <ExplorationNavigation current="test6" />
    <Box sx={{ bgcolor: "#fff", color: "#242424", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" }, display: { md: "grid" }, gridTemplateColumns: "220px minmax(0, 1fr)" }}>
      <Box component="header" sx={{ p: 4, borderRight: { md: "1px solid #ddd" }, display: "flex", flexDirection: { xs: "row", md: "column" }, alignItems: "flex-start", gap: 5 }}>
        <Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 100 }} />
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 13 }}>{[["Expertise", "#expertise"], ["Références", "#references"], ["Contact", "#contact"]].map(([title, href]) => <Box key={href} component="a" href={href} sx={{ textDecoration: "none" }}>{title} ↗</Box>)}</Box>
      </Box>
      <Box component="main" sx={{ minWidth: 0 }}>
        <Box sx={{ p: { xs: 4, md: 8 }, pb: 4 }}><Box sx={{ fontSize: 11, letterSpacing: ".15em", mb: 6 }}>OUVRAGE BLEU INGÉNIERIE — BUREAU D’ÉTUDES</Box><Typography component="h1" sx={{ fontSize: { xs: 44, md: 78 }, fontWeight: 400, letterSpacing: "-.05em", lineHeight: 1.08 }}>Concevoir<br />les liens durables.</Typography><Typography sx={{ maxWidth: 430, mt: 4, color: "#626262", lineHeight: 1.8 }}>Nous accompagnons les maîtres d’ouvrage dans la conception et la réalisation des réseaux de chaleur, de froid et de géothermie.</Typography></Box>
        <Box sx={{ mx: { xs: 4, md: 8 }, minHeight: 260, bgcolor: "#eceeed", position: "relative", overflow: "hidden" }}><Box component="img" src="/network-illustration.svg" alt="" sx={{ width: 1, height: 300, objectFit: "contain", opacity: .6 }} /><Box sx={{ position: "absolute", left: 24, bottom: 20, fontSize: 11 }}>DU TRAIT À L’OUVRAGE / OBI</Box></Box>
        <Box component="section" id="expertise" sx={{ p: { xs: 4, md: 8 } }}><Typography component="h2" sx={{ fontSize: 32, mb: 4 }}>Expertise & missions</Typography>{["Études de faisabilité", "Maîtrise d’œuvre", "Assistance à maîtrise d’ouvrage", "Études d’exécution"].map((title, i) => <Box key={title} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 3, borderTop: "1px solid #ccc", gap: 2 }}><Typography component="h3" sx={{ fontSize: 22 }}>{title}</Typography><Box sx={{ color: "#777", fontSize: 12 }}>0{i + 1}</Box></Box>)}</Box>
        <Box component="section" id="references" sx={{ px: { xs: 4, md: 8 }, pb: 8 }}><Typography component="h2" sx={{ fontSize: 32, mb: 4 }}>Projets choisis</Typography>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Typography key={title} sx={{ py: 2, fontSize: 20, borderBottom: "1px solid #ddd" }}>{title}</Typography>)}</Box>
        <Box component="footer" id="contact" sx={{ p: { xs: 4, md: 8 }, bgcolor: "#242424", color: "#fff" }}><Typography component="h2" sx={{ fontSize: 32 }}>Un projet à concevoir ?</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com ↗</Box></Box>
      </Box>
    </Box>
  </>;
}
