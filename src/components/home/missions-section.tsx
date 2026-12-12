import Box from "@mui/material/Box";
import { missionsGridSx } from "./missions-section.styles";
import { numberedCardGridSx } from "./numbered-card.styles";
import type { MissionsContent } from "@/data/home";
import NumberedCard from "./numbered-card";
import Section, { SectionIntro } from "./section";

export default function MissionsSection({ content }: { content: MissionsContent }) {
  return (
    <Section content={content} variant="missions">
      <SectionIntro title={content.title} description={content.description} />
      <Box sx={[numberedCardGridSx, missionsGridSx]}>
        {content.items.map((mission) => (
          <NumberedCard key={mission.number} {...mission} />
        ))}
      </Box>
    </Section>
  );
}
