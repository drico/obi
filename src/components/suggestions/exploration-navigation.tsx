"use client";

import Box from "@mui/material/Box";
import { useRouter } from "next/navigation";
import { suggestions } from "@/data/suggestions";
import { sitePath } from "@/lib/site-path";

export const explorations = [
  "Grille suisse", "Plan technique", "Journal de territoire", "Bento",
  "Immersion nocturne", "Cabinet d’architecture", "Paysage vivant", "Brutalisme solaire",
  "Édition prestige", "Interface métier", "Portfolio bleu", "Le fil du projet",
  "Atlas des territoires", "Institutionnel", "Essentiel", "Géométrie créative",
  "Duo énergétique", "Conversation", "Système connecté", "Manifeste",
].map((name, index) => ({ name, slug: `test${index + 1}` }));

export default function ExplorationNavigation({ current }: { current: string }) {
  const router = useRouter();
  const index = explorations.findIndex(({ slug }) => slug === current);
  const previous = explorations[(index + explorations.length - 1) % explorations.length];
  const next = explorations[(index + 1) % explorations.length];

  return (
    <Box component="nav" aria-label="Sélecteur des propositions" sx={{
      display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between",
      gap: 1.5, px: { xs: 2, md: 4 }, py: 1.5, bgcolor: "#17212c", color: "#fff",
      fontFamily: "Arial, sans-serif", fontSize: 12,
    }}>
      <Box component="span">EXPLORATION · {index + 1} / 20</Box>
      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
        <Box component="a" href={sitePath(`/${previous.slug}/`)} aria-label="Proposition précédente" sx={{ textDecoration: "none", p: 1 }}>←</Box>
        <Box component="select" aria-label="Choisir une proposition" value={current}
          onChange={(event) => router.push(`/${event.target.value}/`)}
          sx={{ maxWidth: { xs: 230, sm: 360 }, p: 1, borderRadius: 1, bgcolor: "#fff", color: "#17212c", fontSize: 13 }}>
          <optgroup label="20 explorations indépendantes">
            {explorations.map(({ slug, name }, i) => <option key={slug} value={slug}>{i + 1}. {name}</option>)}
          </optgroup>
          <optgroup label="10 chartes initiales">
            {suggestions.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
          </optgroup>
        </Box>
        <Box component="a" href={sitePath(`/${next.slug}/`)} aria-label="Proposition suivante" sx={{ textDecoration: "none", p: 1 }}>→</Box>
        <Box component="a" href={sitePath("/suggestions/")}>Chartes initiales</Box>
        <Box component="a" href={sitePath("/")}>Site actuel</Box>
      </Box>
    </Box>
  );
}
