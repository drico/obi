import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = { title: "Le fil du projet | OBI", robots: { index: false } };

export default function Test12() {
  const steps = [
    ["Écouter le territoire", "Études de faisabilité", "Comprendre les usages, analyser les contraintes et comparer les tracés. Nous dimensionnons le réseau et estimons les travaux à prévoir, pour éclairer les premières décisions avec une lecture précise du terrain."],
    ["Dessiner le réseau", "Maîtrise d’œuvre", "Concevoir les ouvrages et préparer les consultations. La mission se poursuit avec le suivi des travaux jusqu’à leur réception, en conservant le lien entre les intentions, les plans et les réalités du chantier."],
    ["Éclairer les décisions", "Assistance à maîtrise d’ouvrage", "Accompagner les choix techniques, contractuels et organisationnels. Nous aidons le maître d’ouvrage à lire les enjeux de son projet et facilitons les échanges entre les acteurs, à chaque étape de l’avancement."],
    ["Faire aboutir l’ouvrage", "Études d’exécution", "Réaliser les études ciblées pour les entreprises chargées des travaux de réseaux de chaleur et de froid. Les contraintes de réalisation sont prises en compte pour préparer le passage de la conception au terrain."],
  ];
  return <>
    <ExplorationNavigation current="test12" />
    <Box sx={{ bgcolor: "#f9f3eb", color: "#493b31", fontFamily: "'Trebuchet MS', sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src={sitePath("/obi-logo.svg")} alt="OBI" sx={{ width: 96 }} /><Box sx={{ fontSize: 12 }}>DES PREMIÈRES ÉTUDES À LA RÉCEPTION</Box></Box>
      <Box component="main" sx={{ maxWidth: 1100, mx: "auto", px: { xs: 3, md: 6 } }}>
        <Box sx={{ py: 7 }}><Box sx={{ color: "#a65335", fontSize: 13, mb: 4 }}>LA MÉTHODE OBI</Box><Typography component="h1" sx={{ fontSize: { xs: 44, md: 74 }, fontWeight: 700, lineHeight: 1.08 }}>Un projet n’est pas<br />une ligne droite.<br />Nous gardons le fil.</Typography><Typography sx={{ fontSize: 19, mt: 4, maxWidth: 620 }}>Chaleur, froid et géothermie : quatre étapes pour avancer avec une équipe qui connaît votre projet.</Typography></Box>
        <Box component="section" sx={{ mb: 7 }}>{steps.map(([title, mission, text], i) => <Box key={title} sx={{ display: "grid", gridTemplateColumns: { xs: "50px 1fr", md: "110px 1fr" }, gap: { xs: 2, md: 5 } }}>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}><Box sx={{ width: { xs: 44, md: 72 }, height: { xs: 44, md: 72 }, bgcolor: "#a65335", color: "#fff", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 24 }}>{i + 1}</Box><Box sx={{ width: 2, bgcolor: "#d2ab94", flex: 1 }} /></Box>
          <Box sx={{ pb: 7, pt: 1 }}><Box sx={{ fontSize: 12, color: "#a65335", mb: 2 }}>{mission.toUpperCase()}</Box><Typography component="h2" sx={{ fontSize: { xs: 28, md: 40 } }}>{title}</Typography><Typography sx={{ mt: 3, maxWidth: 600, lineHeight: 1.8 }}>{text}</Typography></Box>
        </Box>)}</Box>
        <Box component="section" sx={{ mb: 7 }}><Typography component="h2" sx={{ fontSize: 32, mb: 4 }}>Un fil commun à trois énergies.</Typography>{[["Chaleur", "De la centrale aux sous-stations, des réseaux de chaleur urbains conçus à partir des usages, des tracés et des contraintes du territoire."], ["Froid", "Des ouvrages et des réseaux dimensionnés pour les besoins de rafraîchissement, avec un accompagnement de leur conception jusqu’à leur réalisation."], ["Géothermie", "Des réseaux reliant la source d’énergie aux besoins du territoire, avec une attention aux interfaces entre les ouvrages et leur environnement."]].map(([title, text]) => <Box key={title} sx={{ borderLeft: "2px solid #d2ab94", pl: 4, py: 3 }}><Typography component="h3" sx={{ fontSize: 25, color: "#a65335" }}>{title}</Typography><Typography sx={{ mt: 2, lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box>
        <Box component="section" sx={{ bgcolor: "#ead8c7", p: 5, borderRadius: 3, mb: 7 }}><Typography component="h2" sx={{ fontSize: 32 }}>La continuité, en pratique.</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>Créé en 2021 à Paris, OBI réunit des compétences complémentaires en ingénierie VRD. Les ingénieurs qui participent aux études restent impliqués pendant les travaux. Cette connaissance du projet facilite les échanges entre tous les acteurs et conserve une lecture cohérente de ses enjeux.</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>Proximité, rigueur et responsabilité guident notre accompagnement, avec une attention portée à l’environnement et à la sécurité.</Typography></Box>
        <Box component="section" sx={{ mb: 8 }}><Typography component="h2" sx={{ fontSize: 32, mb: 4 }}>Des fils déjà tissés.</Typography>{[["Plateau de Saclay", "Extension et rénovation des réseaux et sous-stations de chaleur en Île-de-France."], ["Plaine Commune Énergie", "Missions de maîtrise d’œuvre sur les réseaux de chaleur en Seine-Saint-Denis."]].map(([title, text]) => <Box key={title} sx={{ py: 3, borderTop: "1px solid #d2ab94" }}><Typography component="h3" sx={{ fontSize: 26 }}>{title}</Typography><Typography sx={{ mt: 2, lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box>
      </Box>
      <Box component="footer" sx={{ bgcolor: "#493b31", color: "#fff", p: 6, textAlign: "center" }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: 26 }}>Parlons de la première étape →</Box></Box>
    </Box>
  </>;
}
