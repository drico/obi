import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";

export const metadata: Metadata = { title: "Conversation | OBI", robots: { index: false } };

export default function Test18() {
  const questions = [
    ["Par où commence-t-on ?", "Par une étude de faisabilité. Nous analysons le territoire, les usages et les contraintes, puis définissons les tracés et le dimensionnement."],
    ["Qui conçoit les ouvrages ?", "Notre équipe assure la maîtrise d’œuvre : conception, consultations et suivi des travaux jusqu’à leur réception."],
    ["Et si j’ai besoin d’être accompagné ?", "L’assistance à maîtrise d’ouvrage vous aide sur les aspects techniques, contractuels et organisationnels de votre projet."],
    ["Travaillez-vous avec les entreprises ?", "Oui. Nos études d’exécution sont ciblées sur les besoins des entreprises chargées des travaux de réseaux de chaleur et de froid."],
  ];
  return <>
    <ExplorationNavigation current="test18" />
    <Box sx={{ bgcolor: "#f5f1fb", color: "#443c59", fontFamily: "'Trebuchet MS', sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ maxWidth: 1080, mx: "auto", p: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src="/obi-logo.svg" alt="OBI" sx={{ width: 96 }} /><Box sx={{ fontSize: 13 }}>Une équipe, pas un formulaire.</Box></Box>
      <Box component="main" sx={{ maxWidth: 1080, mx: "auto", px: 3 }}>
        <Box sx={{ py: 8, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 6, alignItems: "center" }}>
          <Box><Typography component="h1" sx={{ fontSize: { xs: 44, md: 66 }, lineHeight: 1.08, fontWeight: 700 }}>Vous avez<br />un projet.<br />Parlons-en.</Typography><Typography sx={{ mt: 4, fontSize: 18 }}>Réseaux de chaleur, de froid et géothermie. Nous sommes là pour rendre les prochaines étapes plus claires.</Typography></Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}><Box sx={{ bgcolor: "#fff", p: 3, borderRadius: "24px 24px 24px 0", maxWidth: 360 }}>Comment relier les énergies aux besoins de mon territoire ?</Box><Box sx={{ bgcolor: "#443c59", color: "#fff", p: 3, borderRadius: "24px 24px 0 24px", alignSelf: "flex-end", maxWidth: 360 }}>En commençant par comprendre le terrain. Et en restant à vos côtés jusqu’au bout.</Box></Box>
        </Box>
        <Box component="section" sx={{ py: 5 }}><Typography component="h2" sx={{ fontSize: 34, mb: 4 }}>Les bonnes questions, d’abord.</Typography>{questions.map(([question, answer], i) => <Box component="details" key={question} sx={{ bgcolor: "#fff", borderRadius: 3, mb: 2, p: 3, "&[open]": { boxShadow: 2 } }} open={i === 0}><Box component="summary" sx={{ cursor: "pointer", fontSize: 21, fontWeight: 700 }}>{question}</Box><Typography sx={{ mt: 3, lineHeight: 1.9, color: "#6e647d" }}>{answer}</Typography></Box>)}</Box>
        <Box sx={{ my: 5, p: 4, borderLeft: "4px solid #9382b4" }}><Typography component="h2" sx={{ fontSize: 28 }}>Ils nous ont confié leurs enjeux.</Typography><Typography sx={{ mt: 3 }}>Plateau de Saclay · Plaine Commune Énergie</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>Une connaissance du projet conservée des études jusqu’aux travaux, pour faciliter les échanges entre tous ses acteurs.</Typography></Box>
      </Box>
      <Box component="footer" sx={{ bgcolor: "#443c59", color: "#fff", textAlign: "center", p: 6 }}><Typography component="h2" sx={{ fontSize: 32 }}>Le premier échange est ici.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3, px: 4, py: 2, bgcolor: "#fff", color: "#443c59", borderRadius: 20, textDecoration: "none" }}>contact@bleu-ing.com ↗</Box></Box>
    </Box>
  </>;
}
