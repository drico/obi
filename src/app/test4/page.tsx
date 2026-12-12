import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = { title: "Bento | OBI", robots: { index: false } };

export default function Test4() {
  const missions = [
    ["01", "Études de faisabilité", "#fff", "Comprendre les usages et les contraintes, définir les tracés, dimensionner le réseau et estimer les travaux à prévoir. Le point de départ des choix du projet."],
    ["02", "Maîtrise d’œuvre", "#c8dfd5", "Concevoir les ouvrages, préparer les consultations et suivre les travaux jusqu’à leur réception. Une équipe qui conserve la connaissance du projet de bout en bout."],
    ["03", "Assistance à maîtrise d’ouvrage", "#e9d2ba", "Accompagner les choix techniques, contractuels et organisationnels, en donnant au maître d’ouvrage une lecture claire des enjeux et des prochaines étapes à préparer."],
  ];
  return <>
    <ExplorationNavigation current="test4" />
    <Box sx={{ bgcolor: "#edf0e9", color: "#183c31", p: { xs: 2, md: 5 }, fontFamily: "'Trebuchet MS', sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4 }}><Box component="img" src={sitePath("/obi-logo.svg")} alt="OBI" sx={{ width: 96 }} /><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ bgcolor: "#183c31", color: "#fff", borderRadius: 20, px: 3, py: 2, textDecoration: "none" }}>Un projet ? ↗</Box></Box>
      <Box component="main" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 2.5 }}>
        <Box sx={{ gridColumn: { md: "span 2" }, bgcolor: "#d8eab9", borderRadius: 6, p: { xs: 4, md: 7 }, minHeight: 400 }}><Box sx={{ fontSize: 12, mb: 5 }}>OUVRAGE BLEU INGÉNIERIE · PARIS</Box><Typography component="h1" sx={{ fontSize: { xs: 48, md: 76 }, lineHeight: 1, fontWeight: 700, letterSpacing: "-.05em" }}>On relie.<br />Vous avancez.</Typography><Typography sx={{ mt: 4, maxWidth: 470, fontSize: 18 }}>Votre partenaire pour concevoir et réaliser les réseaux énergétiques des territoires.</Typography></Box>
        <Box sx={{ bgcolor: "#183c31", color: "#d8eab9", borderRadius: 6, p: 4, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Typography component="h2" sx={{ fontSize: 30 }}>Chaleur.<br />Froid.<br />Géothermie.</Typography><Box component="img" src={sitePath("/network-illustration.svg")} alt="" sx={{ width: 1, height: 180, objectFit: "contain" }} /><Box>Trois énergies. Une même exigence.</Box></Box>
        {missions.map(([number, title, color, text]) => <Box key={number} component="section" sx={{ bgcolor: color, borderRadius: 6, p: 4, minHeight: 240 }}><Box sx={{ mb: 4 }}>{number} ↗</Box><Typography component="h2" sx={{ fontSize: 27 }}>{title}</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>{text}</Typography></Box>)}
        <Box sx={{ bgcolor: "#e2dff1", borderRadius: 6, p: 4 }}><Typography component="h2" sx={{ fontSize: 27 }}>Études d’exécution</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>Des études ciblées pour les entreprises chargées des travaux de réseaux de chaleur et de froid. Nous prenons en compte les contraintes de réalisation pour préparer le passage au terrain.</Typography></Box>
        <Box component="section" sx={{ gridColumn: { md: "span 2" }, bgcolor: "#fff", borderRadius: 6, p: 4 }}><Box sx={{ fontSize: 12, mb: 3 }}>DU CONCRET</Box><Typography component="h2" sx={{ fontSize: 30 }}>Des projets ancrés dans les territoires.</Typography>{[["Plateau de Saclay", "Extension et rénovation des réseaux et sous-stations de chaleur en Île-de-France."], ["Plaine Commune Énergie", "Missions de maîtrise d’œuvre sur les réseaux de chaleur en Seine-Saint-Denis."]].map(([title, text]) => <Box key={title} sx={{ mt: 3 }}><Typography component="h3" sx={{ fontSize: 23 }}>{title}</Typography><Typography sx={{ mt: 1, lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box>
        <Box component="section" sx={{ gridColumn: { md: "span 2" }, bgcolor: "#c8dfd5", borderRadius: 6, p: 4 }}><Typography component="h2" sx={{ fontSize: 30 }}>Trois domaines, des enjeux concrets.</Typography>{[["Chaleur", "De la centrale aux sous-stations, des réseaux de chaleur conçus pour les usages et les contraintes du milieu urbain."], ["Froid", "Des tracés et des ouvrages pensés pour les besoins de rafraîchissement, avec un accompagnement de la conception à la réalisation."], ["Géothermie", "Des réseaux qui relient les sources d’énergie aux besoins du territoire, en conservant une vision cohérente de l’ensemble des ouvrages."]].map(([title, text]) => <Box key={title} sx={{ mt: 3 }}><Typography component="h3" sx={{ fontSize: 23 }}>{title}</Typography><Typography sx={{ mt: 1, lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box>
        <Box component="section" sx={{ bgcolor: "#d8eab9", borderRadius: 6, p: 4 }}><Box sx={{ fontSize: 12, mb: 3 }}>L’ÉQUIPE OBI</Box><Typography component="h2" sx={{ fontSize: 30 }}>Proches du projet. Présents sur le terrain.</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>Bureau d’études VRD créé en 2021 à Paris, OBI réunit des compétences complémentaires. Les ingénieurs qui participent aux études restent impliqués pendant les travaux, pour conserver la connaissance du projet et faciliter les échanges entre ses acteurs.</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>Rigueur, continuité et responsabilité, avec une attention portée à l’environnement et à la sécurité.</Typography></Box>
      </Box>
      <Box component="footer" sx={{ mt: 3, borderRadius: 6, bgcolor: "#183c31", color: "#fff", p: 4 }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: 22 }}>Construisons la suite ensemble →</Box></Box>
    </Box>
  </>;
}
