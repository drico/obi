import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Interface métier | OBI", robots: { index: false } };

export default function Test10() {
  return <>
    <ExplorationNavigation current="test10" />
    <Box sx={{ bgcolor: "#f0f3f8", color: "#20324a", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ bgcolor: "#fff", px: 3, py: 2, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #d6dfeb" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 80 }} /><Box sx={{ fontSize: 12 }}>BUREAU D’ÉTUDES / VUE D’ENSEMBLE</Box><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ bgcolor: "#215ba8", color: "#fff", px: 2, py: 1.5, borderRadius: 1, textDecoration: "none" }}>Nouveau projet ↗</Box></Box>
      <Box component="main" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "200px minmax(0, 1fr)" }, minHeight: 900 }}>
        <Box sx={{ bgcolor: "#20324a", color: "#fff", p: 3 }}><Box sx={{ fontSize: 11, color: "#aabbd2", mb: 3 }}>DOMAINES D’INTERVENTION</Box>{["Chaleur", "Froid", "Géothermie"].map(title => <Box key={title} sx={{ py: 2, borderBottom: "1px solid #ffffff20" }}>◦ {title}</Box>)}<Box sx={{ mt: 6, fontSize: 12, color: "#aabbd2" }}>Paris<br />Créé en 2021<br />Ouvrage Bleu Ingénierie</Box></Box>
        <Box sx={{ p: { xs: 3, md: 5 }, minWidth: 0 }}><Box sx={{ fontSize: 12, mb: 2, color: "#62738a" }}>OBI / EXPERTISE</Box><Typography component="h1" sx={{ fontSize: { xs: 34, md: 48 }, fontWeight: 700 }}>Votre projet, de bout en bout.</Typography><Typography sx={{ mt: 2, color: "#62738a" }}>Un accompagnement structuré pour les réseaux énergétiques.</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "repeat(3, 1fr)" }, gap: 2, my: 5 }}>{[["01", "Analyser", "Territoire, usages et faisabilité"], ["02", "Concevoir", "Ouvrages et réseaux"], ["03", "Accompagner", "Décisions et réalisation"]].map(([number, title, text]) => <Box key={number} sx={{ bgcolor: "#fff", p: 3, border: "1px solid #d6dfeb", borderRadius: 2 }}><Box sx={{ color: "#215ba8", fontWeight: 700 }}>{number}</Box><Typography component="h2" sx={{ fontSize: 23, mt: 3 }}>{title}</Typography><Typography sx={{ fontSize: 14, mt: 2, color: "#62738a" }}>{text}</Typography></Box>)}</Box>
          <Box component="section" sx={{ bgcolor: "#fff", border: "1px solid #d6dfeb", borderRadius: 2, p: 3 }}><Typography component="h2" sx={{ fontSize: 24, mb: 3 }}>Catalogue des missions</Typography>{["Études de faisabilité", "Maîtrise d’œuvre", "Assistance à maîtrise d’ouvrage", "Études d’exécution"].map((title, i) => <Box key={title} sx={{ display: "flex", justifyContent: "space-between", gap: 2, py: 2, borderTop: "1px solid #e4eaf2" }}><Box>{title}</Box><Box sx={{ fontSize: 12, color: "#215ba8", whiteSpace: "nowrap" }}>MISSION 0{i + 1}</Box></Box>)}</Box>
          <Box component="section" sx={{ mt: 4, bgcolor: "#fff", border: "1px solid #d6dfeb", borderRadius: 2, p: 3 }}><Typography component="h2" sx={{ fontSize: 24 }}>Références</Typography>{["Plateau de Saclay", "Plaine Commune Énergie"].map(title => <Box key={title} sx={{ py: 3, borderBottom: "1px solid #e4eaf2", display: "flex", justifyContent: "space-between", gap: 2 }}><Box>{title}</Box><Box sx={{ fontSize: 12, color: "#62738a" }}>Réseaux de chaleur</Box></Box>)}</Box>
          <Box component="footer" sx={{ mt: 5 }}><Box component="a" href="mailto:contact@bleu-ing.com">Contacter l’équipe OBI → contact@bleu-ing.com</Box></Box>
        </Box>
      </Box>
    </Box>
  </>;
}
