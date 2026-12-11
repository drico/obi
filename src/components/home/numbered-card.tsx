import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { pageSx } from "./home.styles";
import type { NumberedItem } from "@/data/home";

export default function NumberedCard({
  number,
  title,
  description,
}: NumberedItem) {
  return (
    <Box component="article" sx={pageSx.numberedCard}>
      <Box component="span" sx={pageSx.numberedCardNumber}>
        {number} /
      </Box>
      {(title || description) && (
        <Box sx={pageSx.numberedCardContent}>
          {title && (
            <Typography component="h3" sx={pageSx.numberedCardTitle}>
              {title}
            </Typography>
          )}
          {description && (
            <Typography component="p" sx={pageSx.numberedCardDescription}>
              {description}
            </Typography>
          )}
        </Box>
      )}
      <Box component="span" sx={pageSx.numberedCardArrow} aria-hidden="true">
        ↗
      </Box>
    </Box>
  );
}
