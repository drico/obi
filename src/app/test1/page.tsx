import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = { title: "Grille suisse | OBI", robots: { index: false } };

export default function Test1() {
  const missions = [
    ["Études de faisabilité", "Analyser les usages et les contraintes du territoire, comparer les tracés, dimensionner le réseau et estimer les travaux pour éclairer les premières décisions."],
    ["Maîtrise d’œuvre", "Concevoir les ouvrages, préparer les consultations et suivre les travaux jusqu’à leur réception, en maintenant le lien entre les intentions et le terrain."],
    ["Assistance à maîtrise d’ouvrage", "Accompagner les choix techniques, contractuels et organisationnels. Donner au maître d’ouvrage une lecture claire des enjeux à chaque étape de son projet."],
    ["Études d’exécution", "Réaliser les études ciblées pour les entreprises chargées des travaux de réseaux de chaleur et de froid, en tenant compte des contraintes de réalisation."],
  ];
  return <>
    <ExplorationNavigation current="test1" />
    <Box sx={{ bgcolor: "#f6f5f0", color: "#202020", fontFamily: "Arial, sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ mx: { xs: 3, md: 8 }, py: 3, borderBottom: "2px solid #202020", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box component="img" src={sitePath("/obi-logo.svg")} alt="OBI" sx={{ width: 100 }} />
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
          {missions.map(([title, text], i) => <Box key={title} sx={{ py: 5, pr: 3, borderBottom: "1px solid #b9b9b2" }}><Box sx={{ color: "#c03b29", mb: 4, fontSize: 36 }}>0{i + 1}</Box><Typography component="h2" sx={{ fontSize: 22, fontWeight: 700 }}>{title}</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>{text}</Typography></Box>)}
        </Box>
        <Box component="section" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 3fr" }, gap: 4, py: 8, borderBottom: "1px solid #b9b9b2" }}>
          <Box sx={{ fontSize: 12 }}>02 — NOS DOMAINES</Box>
          <Box><Typography component="h2" sx={{ fontSize: 36, mb: 4 }}>Trois énergies. Un même regard.</Typography>{[["Chaleur", "Relier la centrale aux sous-stations et inscrire les réseaux de chaleur dans les contraintes du milieu urbain."], ["Froid", "Concevoir les réseaux de froid en partant des usages, des tracés possibles et des ouvrages nécessaires à leur réalisation."], ["Géothermie", "Accompagner les projets de réseaux associés à la géothermie, en assurant la cohérence entre les sources d’énergie et les besoins du territoire."]].map(([title, text]) => <Box key={title} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 2fr" }, gap: 3, py: 3 }}><Typography component="h3" sx={{ fontSize: 24, color: "#c03b29" }}>{title}</Typography><Typography sx={{ lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box>
        </Box>
        <Box component="section" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 3fr" }, gap: 4, py: 8 }}>
          <Box sx={{ fontSize: 12 }}>03 — RÉFÉRENCES</Box>
          <Box>{[["Plateau de Saclay", "Île-de-France", "Extension et rénovation des réseaux et sous-stations de chaleur."], ["Plaine Commune Énergie", "Seine-Saint-Denis", "Missions de maîtrise d’œuvre sur les réseaux de chaleur."]].map(([title, location, text]) => <Box key={title} sx={{ py: 3, borderBottom: "1px solid #202020" }}><Box sx={{ fontSize: 12 }}>{location}</Box><Typography component="h2" sx={{ mt: 2, fontSize: { xs: 30, md: 48 } }}>{title}</Typography><Typography sx={{ mt: 2, lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box>
        </Box>
        <Box component="section" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 3fr" }, gap: 4, py: 8, borderTop: "2px solid #202020" }}><Box sx={{ fontSize: 12 }}>04 — L’ÉQUIPE</Box><Box><Typography component="h2" sx={{ fontSize: 36 }}>La continuité fait la différence.</Typography><Typography sx={{ mt: 4, maxWidth: 650, lineHeight: 1.8 }}>Créé en 2021 à Paris, OBI réunit des compétences complémentaires en ingénierie VRD. Les ingénieurs qui participent aux études restent impliqués pendant les travaux : la connaissance du projet se conserve, les échanges restent directs et les décisions gardent leur cohérence.</Typography><Typography sx={{ mt: 3, maxWidth: 650, lineHeight: 1.8 }}>Proximité, rigueur et responsabilité guident notre accompagnement, avec une attention portée à l’environnement et à la sécurité.</Typography></Box></Box>
      </Box>
      <Box component="footer" id="contact" sx={{ bgcolor: "#c03b29", color: "#fff", px: { xs: 3, md: 8 }, py: 7 }}><Typography component="h2" sx={{ fontSize: { xs: 36, md: 64 }, fontWeight: 700 }}>Construisons la suite.</Typography><Typography sx={{ mt: 3, maxWidth: 560 }}>Un territoire, un réseau à développer ou un ouvrage à rénover ? Présentez-nous votre contexte et les prochaines étapes à préparer.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3 }}>contact@bleu-ing.com ↗</Box></Box>
    </Box>
  </>;
}
