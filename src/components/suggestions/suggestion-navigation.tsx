import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { suggestions, type GraphicSuggestion } from "@/data/suggestions";
import { sitePath } from "@/lib/site-path";
import { suggestionNavSx } from "./suggestion-navigation.styles";

export default function SuggestionNavigation({ current }: { current: GraphicSuggestion }) {
  return (
    <Box component="nav" aria-label="Comparaison des chartes graphiques" sx={suggestionNavSx.root}>
      <Box>
        <Typography component="p" sx={suggestionNavSx.title}>{current.name}</Typography>
        <Typography component="p" sx={suggestionNavSx.description}>{current.description}</Typography>
      </Box>
      <Box sx={suggestionNavSx.links}>
        <Box component="a" href={sitePath("/test1/")} sx={suggestionNavSx.link}>20 explorations</Box>
        <Box component="a" href={sitePath("/suggestions/")} sx={suggestionNavSx.link}>Toutes</Box>
        {suggestions.map((suggestion, index) => (
          <Box
            component="a"
            key={suggestion.slug}
            href={sitePath(`/${suggestion.slug}/`)}
            aria-label={`${index + 1} : ${suggestion.name}`}
            aria-current={suggestion.slug === current.slug ? "page" : undefined}
            sx={suggestionNavSx.link}
          >
            {index + 1}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
