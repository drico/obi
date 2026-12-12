import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ExplorationNavigation from "@/components/suggestions/exploration-navigation";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = { title: "Conversation | OBI", robots: { index: false } };

export default function Test18() {
  const questions = [
    ["Par où commence-t-on ?", "Par une étude de faisabilité. Nous analysons le territoire, les usages et les contraintes, puis définissons les tracés, le dimensionnement et l’estimation des travaux. Un premier échange permet de situer votre projet et les décisions à préparer."],
    ["Qui conçoit les ouvrages ?", "Notre équipe assure la maîtrise d’œuvre : conception, consultations et suivi des travaux jusqu’à leur réception."],
    ["Et si j’ai besoin d’être accompagné ?", "L’assistance à maîtrise d’ouvrage vous aide sur les aspects techniques, contractuels et organisationnels de votre projet."],
    ["Travaillez-vous avec les entreprises ?", "Oui. Nos études d’exécution sont ciblées sur les besoins des entreprises chargées des travaux de réseaux de chaleur et de froid."],
    ["Est-ce que l’équipe change après les études ?", "Les ingénieurs qui participent aux études restent impliqués pendant les travaux. Cette continuité préserve la connaissance du projet et facilite les échanges entre ses acteurs, sans perdre le lien avec les choix de conception."],
    ["Que préparer pour un premier échange ?", "Présentez-nous le territoire concerné, les usages envisagés, l’étape actuelle du projet et les contraintes déjà identifiées. Ces repères nous aideront à aborder les sujets utiles et à comprendre l’accompagnement dont vous avez besoin."],
  ];
  return <>
    <ExplorationNavigation current="test18" />
    <Box sx={{ bgcolor: "#f5f1fb", color: "#443c59", fontFamily: "'Trebuchet MS', sans-serif", "& .MuiTypography-root": { fontFamily: "inherit" } }}>
      <Box component="header" sx={{ maxWidth: 1080, mx: "auto", p: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box component="img" src={sitePath("/obi-logo.svg")} alt="OBI" sx={{ width: 96 }} /><Box sx={{ fontSize: 13 }}>Une équipe, pas un formulaire.</Box></Box>
      <Box component="main" sx={{ maxWidth: 1080, mx: "auto", px: 3 }}>
        <Box sx={{ py: 8, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 6, alignItems: "center" }}>
          <Box><Typography component="h1" sx={{ fontSize: { xs: 44, md: 66 }, lineHeight: 1.08, fontWeight: 700 }}>Vous avez<br />un projet.<br />Parlons-en.</Typography><Typography sx={{ mt: 4, fontSize: 18 }}>Réseaux de chaleur, de froid et géothermie. Nous sommes là pour rendre les prochaines étapes plus claires.</Typography></Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}><Box sx={{ bgcolor: "#fff", p: 3, borderRadius: "24px 24px 24px 0", maxWidth: 360 }}>Comment relier les énergies aux besoins de mon territoire ?</Box><Box sx={{ bgcolor: "#443c59", color: "#fff", p: 3, borderRadius: "24px 24px 0 24px", alignSelf: "flex-end", maxWidth: 360 }}>En commençant par comprendre le terrain. Et en restant à vos côtés jusqu’au bout.</Box></Box>
        </Box>
        <Box component="section" sx={{ py: 5 }}><Typography component="h2" sx={{ fontSize: 34, mb: 4 }}>Les bonnes questions, d’abord.</Typography>{questions.map(([question, answer], i) => <Box component="details" key={question} sx={{ bgcolor: "#fff", borderRadius: 3, mb: 2, p: 3, "&[open]": { boxShadow: 2 } }} open={i === 0}><Box component="summary" sx={{ cursor: "pointer", fontSize: 21, fontWeight: 700 }}>{question}</Box><Typography sx={{ mt: 3, lineHeight: 1.9, color: "#6e647d" }}>{answer}</Typography></Box>)}</Box>
        <Box component="section" sx={{ py: 5 }}><Typography component="h2" sx={{ fontSize: 34, mb: 4 }}>De quelle énergie parlons-nous ?</Typography><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 3 }}>{[["Chaleur", "De la centrale aux sous-stations, nous concevons les réseaux de chaleur urbains en tenant compte des usages, des tracés et des contraintes du terrain."], ["Froid", "Les besoins de rafraîchissement orientent le dimensionnement et la conception des réseaux de froid, puis les études nécessaires à leur réalisation et à leurs ouvrages."], ["Géothermie", "Nous accompagnons les réseaux associés à la géothermie, avec une lecture cohérente des interfaces entre la source d’énergie, les ouvrages et les usages du territoire."]].map(([title, text]) => <Box key={title} sx={{ bgcolor: "#ebe2f6", p: 3, borderRadius: "24px 24px 24px 0" }}><Typography component="h3" sx={{ fontSize: 25 }}>{title}</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box></Box>
        <Box component="section" sx={{ my: 5, p: 4, borderLeft: "4px solid #9382b4" }}><Typography component="h2" sx={{ fontSize: 28 }}>Ils nous ont confié leurs enjeux.</Typography>{[["Plateau de Saclay", "Extension et rénovation des réseaux et sous-stations de chaleur en Île-de-France."], ["Plaine Commune Énergie", "Missions de maîtrise d’œuvre sur les réseaux de chaleur en Seine-Saint-Denis."]].map(([title, text]) => <Box key={title} sx={{ mt: 4 }}><Typography component="h3" sx={{ fontSize: 23 }}>{title}</Typography><Typography sx={{ mt: 2, lineHeight: 1.8 }}>{text}</Typography></Box>)}</Box>
        <Box component="section" sx={{ py: 5, mb: 5 }}><Typography component="h2" sx={{ fontSize: 34 }}>Et derrière les réponses, une équipe.</Typography><Typography sx={{ mt: 4, lineHeight: 1.8 }}>Créé en 2021 à Paris, OBI réunit des compétences complémentaires en ingénierie VRD. Nous gardons la connaissance du projet des études jusqu’aux travaux, pour faciliter les échanges entre ses acteurs et conserver une vision cohérente de ses enjeux.</Typography><Typography sx={{ mt: 3, lineHeight: 1.8 }}>La proximité, la rigueur et la responsabilité guident notre accompagnement, avec une attention portée à l’environnement et à la sécurité. Le dialogue reste au centre de notre manière de travailler.</Typography></Box>
      </Box>
      <Box component="footer" sx={{ bgcolor: "#443c59", color: "#fff", textAlign: "center", p: 6 }}><Typography component="h2" sx={{ fontSize: 32 }}>Le premier échange est ici.</Typography><Box component="a" href="mailto:contact@bleu-ing.com" sx={{ display: "inline-block", mt: 3, px: 4, py: 2, bgcolor: "#fff", color: "#443c59", borderRadius: 20, textDecoration: "none" }}>contact@bleu-ing.com ↗</Box></Box>
    </Box>
  </>;
}
