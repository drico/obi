import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { pageSx } from "./home.styles";
import type { ExpertiseContent } from "@/data/home";
import NumberedCard from "./numbered-card";
import Section, { SectionTitle } from "./section";

export default function ExpertiseSection({ content }: { content: ExpertiseContent }) {
  return (
    <Section content={content} variant="expertise">
      <Box sx={pageSx.expertiseGrid}>
        <SectionTitle title={content.title} />
        <Box sx={pageSx.expertiseIntro}>
          <Typography component="p" sx={pageSx.lead}>{content.lead}</Typography>
          <Typography component="p" sx={[pageSx.bodyCopy, pageSx.introBodyCopy]}>
            {content.description}
          </Typography>
        </Box>
      </Box>
      <Box sx={[pageSx.numberedCardGrid, pageSx.expertiseTypes]}>
        {content.items.map((item) => (
          <NumberedCard key={item.number} {...item} />
        ))}
      </Box>
    </Section>
  );
}
