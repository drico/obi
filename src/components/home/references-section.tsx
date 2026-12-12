import Box from "@mui/material/Box";
import { referencesGridSx } from "./references-section.styles";
import type { ReferencesContent } from "@/data/home";
import ReferenceCard from "./reference-card";
import Section, { SectionIntro } from "./section";

export default function ReferencesSection({ content }: { content: ReferencesContent }) {
  return (
    <Section content={content} variant="references">
      <SectionIntro title={content.title} description={content.description} />
      <Box sx={referencesGridSx}>
        {content.items.map((reference, index) => (
          <ReferenceCard
            key={reference.id}
            reference={reference}
            index={index + 1}
            total={content.items.length}
          />
        ))}
      </Box>
    </Section>
  );
}
