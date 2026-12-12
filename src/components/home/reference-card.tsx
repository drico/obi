import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { referenceCardSx } from "./reference-card.styles";
import type { Reference } from "@/data/home";

export default function ReferenceCard({
  reference,
  index,
  total,
}: {
  reference: Reference;
  index: number;
  total: number;
}) {
  return (
    <Box
      component="article"
      sx={[
        referenceCardSx.root,
        reference.appearance === "one" ? referenceCardSx.one : referenceCardSx.two,
      ]}
    >
      <Box sx={referenceCardSx.top}>
        <span>{reference.category}</span>
        <span>{String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </Box>
      <Box>
        <Typography component="p" sx={referenceCardSx.location}>{reference.location}</Typography>
        <Typography component="h3" sx={referenceCardSx.title}>{reference.title}</Typography>
        <Typography component="p" sx={referenceCardSx.description}>
          {reference.description}
        </Typography>
      </Box>
    </Box>
  );
}
