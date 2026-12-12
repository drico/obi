import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = { title: "Plan technique | OBI", robots: { index: false } };

export default function Test2() {
  const steps = [
    ["01", "ANALYSER", "Études de faisabilité : comprendre les usages et les contraintes, comparer les tracés, dimensionner le réseau et estimer les travaux à prévoir."],
    ["02", "CONCEVOIR", "Maîtrise d’œuvre : définir les ouvrages, préparer les consultations et suivre la réalisation jusqu’à la réception, en maintenant la cohérence technique du projet."],
    ["03", "ACCOMPAGNER", "Assistance à maîtrise d’ouvrage : éclairer les décisions techniques, contractuelles et organisationnelles et faciliter les échanges entre les acteurs du projet."],
    ["04", "RÉALISER", "Études d’exécution : préparer les études ciblées pour les entreprises chargées des travaux de réseaux de chaleur et de froid, au plus près des contraintes du chantier."],
  ];
  return <>
    <ExplorationNavigation current="test2" />
    <Box sx={{ bgcolor: "#102c4b", color: "#e7f3ff", fontFamily: "'Courier New', monospace", backgroundImage: "linear-gradient(#ffffff08 1px, transparent 1px), linear-gradient(90deg, #ffffff08 1px, transparent 1px)", backgroundSize: "40px 40px", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ p: { xs: 3, md: 5 }, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #87b4d7" }}><Box component="img" src={sitePath("/obi-logo.svg")} alt="OBI" sx={{ width: 88, bgcolor: "#fff", p: 1 }} /><Box sx={{ fontSize: 12 }}>BUREAU D’ÉTUDES / PARIS<br />CHALEUR · FROID · GÉOTHERMIE</Box></Box>
      <Box component="main" sx={{ p: { xs: 3, md: 6 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 5, alignItems: "center", py: 6 }}>
          <Box><Box sx={{ color: "#83dce8", mb: 3 }}>FIG. 01 / LE RÉSEAU COMME SYSTÈME</Box><Typography component="h1" sx={{ fontSize: { xs: 40, md: 66 }, lineHeight: 1.1, fontWeight: 700 }}>De la centrale<br />au territoire.</Typography><Typography sx={{ mt: 4, maxWidth: 430, color: "#bad3e9" }}>Conception, dimensionnement et suivi de réalisation de vos réseaux énergétiques.</Typography></Box>
          <Box sx={{ border: "1px solid #83dce8", minHeight: 340, position: "relative", p: 3 }}>
            <Box sx={{ fontSize: 11 }}>SCHÉMA DE PRINCIPE / NON CONTRACTUEL</Box>
            <Box component="img" src={sitePath("/network-illustration.svg")} alt="" sx={{ width: 1, height: 290, objectFit: "contain" }} />
            <Box sx={{ position: "absolute", bottom: 20, right: 20, color: "#83dce8", fontSize: 12 }}>RÉSEAU → SOUS-STATIONS</Box>
          </Box>
        </Box>
        <Box component="section" sx={{ borderTop: "1px solid #87b4d7" }}>{steps.map(([number, title, text]) => <Box key={number} sx={{ display: "grid", gridTemplateColumns: { xs: "50px 1fr", md: "80px 1fr 2fr" }, gap: 3, py: 4, borderBottom: "1px solid #ffffff30" }}><Box sx={{ color: "#83dce8" }}>{number}</Box><Typography component="h2" sx={{ fontSize: 20 }}>{title}</Typography><Typography sx={{ gridColumn: { xs: "2", md: "auto" }, color: "#bad3e9" }}>{text}</Typography></Box>)}</Box>
        <Box component="section" sx={{ py: 7 }}><Box sx={{ color: "#83dce8", fontSize: 12, mb: 4 }}>FIG. 02 / PÉRIMÈTRE D’INTERVENTION</Box><Typography component="h2" sx={{ fontSize: 30, mb: 4 }}>Trois systèmes à penser dans leur ensemble.</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 4 }}>{[["CHALEUR", "De la sortie de la centrale à l’arrivée en sous-station, nous étudions les tracés et les ouvrages des réseaux de chaleur urbains."], ["FROID", "Les usages et les contraintes du terrain orientent le dimensionnement et la conception des réseaux de froid, puis les études nécessaires à leur réalisation."], ["GÉOTHERMIE", "Nous accompagnons les réseaux associés à la géothermie, avec une attention aux interfaces entre la source d’énergie, les ouvrages et les besoins du territoire."]].map(([title, text]) => <Box key={title} sx={{ border: "1px solid #87b4d7", p: 3 }}><Typography component="h3" sx={{ fontSize: 20, color: "#83dce8" }}>{title}</Typography><Typography sx={{ mt: 3, color: "#bad3e9", lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box></Box>
        <Box component="section" sx={{ pb: 6 }}><Typography component="h2" sx={{ fontSize: 30, mb: 4 }}>Dossiers de référence</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>{[["Plateau de Saclay", "ÎLE-DE-FRANCE", "Extension et rénovation des réseaux et sous-stations de chaleur."], ["Plaine Commune Énergie", "SEINE-SAINT-DENIS", "Missions de maîtrise d’œuvre sur les réseaux de chaleur."]].map(([title, location, text]) => <Box key={title} sx={{ border: "1px dashed #87b4d7", p: 3 }}><Box sx={{ fontSize: 11, color: "#83dce8" }}>{location}</Box><Typography component="h3" sx={{ fontSize: 23, mt: 2 }}>{title}</Typography><Typography sx={{ mt: 3, color: "#bad3e9", lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box></Box>
        <Box component="section" sx={{ borderTop: "1px solid #87b4d7", py: 6, maxWidth: 780 }}><Box sx={{ fontSize: 12, color: "#83dce8", mb: 3 }}>NOTE DE MÉTHODE / CONTINUITÉ</Box><Typography component="h2" sx={{ fontSize: 30 }}>La connaissance du projet ne se perd pas.</Typography><Typography sx={{ mt: 4, color: "#bad3e9", lineHeight: 1.8 }}>OBI est un bureau d’études VRD créé en 2021 à Paris. Les ingénieurs impliqués dans les études restent présents pendant les travaux. Cette continuité facilite les échanges, relie la conception aux réalités du terrain et conserve une lecture précise des enjeux de l’ouvrage.</Typography><Typography sx={{ mt: 3, color: "#bad3e9", lineHeight: 1.8 }}>Proximité, rigueur et responsabilité structurent notre accompagnement. L’environnement et la sécurité font partie des points d’attention du projet.</Typography></Box>
      </Box>
      <Box component="footer" sx={{ p: { xs: 3, md: 6 }, bgcolor: "#83dce8", color: "#102c4b" }}><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ fontSize: { xs: 18, md: 28 }, fontWeight: 700 }}>INITIER UN PROJET → contact@bleu-ing.com</Box></Box>
    </Box>
  </>;
}
