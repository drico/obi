import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { numberedCardSx } from "./numbered-card.styles";
import type { NumberedItem } from "@/data/home";

export default function NumberedCard({
  number,
  title,
  description,
}: NumberedItem) {
  return (
    <Box component="article" sx={numberedCardSx.root}>
      <Box component="span" sx={numberedCardSx.number}>
        {number} /
      </Box>
      {(title || description) && (
        <Box sx={numberedCardSx.content}>
          {title && (
            <Typography component="h3" sx={numberedCardSx.title}>
              {title}
            </Typography>
          )}
          {description && (
            <Typography component="p" sx={numberedCardSx.description}>
              {description}
            </Typography>
          )}
        </Box>
      )}
      <Box component="span" sx={numberedCardSx.arrow} aria-hidden="true">
        ↗
      </Box>
    </Box>
  );
}
