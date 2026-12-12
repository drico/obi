import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import { gallerySx } from "@/components/suggestions/suggestion-gallery.styles";
import { suggestions } from "@/data/suggestions";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "10 chartes graphiques | OBI",
  robots: { index: false, follow: false },
};

export default function SuggestionsPage() {
  return (
    <Box component="main" sx={gallerySx.root}>
      <Container maxWidth="lg">
        <Typography component="h1" sx={gallerySx.title}>Dix directions pour OBI.</Typography>
        <Typography component="p" sx={gallerySx.description}>
          Même logo, mêmes contenus, dix univers graphiques. Ouvrez une proposition
          pour juger les couleurs, la typographie et les composants sur toute la page.
        </Typography>
        <Box sx={gallerySx.grid}>
          {suggestions.map((suggestion, index) => (
            <Box component="a" href={sitePath(`/${suggestion.slug}/`)} key={suggestion.slug} sx={gallerySx.card}>
              <Box sx={[
                gallerySx.preview,
                { background: suggestion.colors.hero, color: suggestion.colors.heroText },
              ]}>
                <Typography component="p" sx={[
                  gallerySx.previewTitle,
                  { fontFamily: suggestion.headingFont, fontWeight: suggestion.headingWeight },
                ]}>
                  L’énergie circule.<br />Nous traçons le chemin.
                </Typography>
                <Box sx={gallerySx.swatches}>
                  {[suggestion.colors.ink, suggestion.colors.accent, suggestion.colors.tint].map((color) => (
                    <Box component="span" key={color} sx={[gallerySx.swatch, { backgroundColor: color }]} />
                  ))}
                </Box>
              </Box>
              <Box sx={gallerySx.details}>
                <Typography component="h2" sx={gallerySx.name}>{index + 1}. {suggestion.name}</Typography>
                <Typography component="p" sx={gallerySx.summary}>{suggestion.description}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mt: 4 }}>
          <Box component="a" href={sitePath("/test1/")}>Explorer les 20 compositions indépendantes</Box>
          <Box component="a" href={sitePath("/")}>Voir le site actuel</Box>
        </Box>
      </Container>
    </Box>
  );
}
