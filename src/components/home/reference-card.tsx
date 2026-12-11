import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { pageSx } from "./home.styles";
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
        pageSx.referenceCard,
        reference.appearance === "one" ? pageSx.referenceCardOne : pageSx.referenceCardTwo,
      ]}
    >
      <Box sx={pageSx.referenceCardTop}>
        <span>{reference.category}</span>
        <span>{String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </Box>
      <Box>
        <Typography component="p" sx={pageSx.referenceLocation}>{reference.location}</Typography>
        <Typography component="h3" sx={pageSx.referenceTitle}>{reference.title}</Typography>
        <Typography component="p" sx={pageSx.referenceDescription}>
          {reference.description}
        </Typography>
      </Box>
    </Box>
  );
}
