import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { expertiseSx } from "./expertise-section.styles";
import { numberedCardGridSx } from "./numbered-card.styles";
import { sectionSx } from "./section.styles";
import type { ExpertiseContent } from "@/data/home";
import NumberedCard from "./numbered-card";
import Section, { SectionTitle } from "./section";

export default function ExpertiseSection({ content }: { content: ExpertiseContent }) {
  return (
    <Section content={content} variant="expertise">
      <Box sx={expertiseSx.grid}>
        <SectionTitle title={content.title} />
        <Box sx={expertiseSx.intro}>
          <Typography component="p" sx={sectionSx.lead}>{content.lead}</Typography>
          <Typography component="p" sx={[sectionSx.body, sectionSx.introBody]}>
            {content.description}
          </Typography>
        </Box>
      </Box>
      <Box sx={[numberedCardGridSx, expertiseSx.cards]}>
        {content.items.map((item) => (
          <NumberedCard key={item.number} {...item} />
        ))}
      </Box>
    </Section>
  );
}
