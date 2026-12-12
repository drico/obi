import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { aboutSx } from "./about-section.styles";
import { sectionSx } from "./section.styles";
import type { AboutContent } from "@/data/home";
import Section, { SectionTitle } from "./section";

export default function AboutSection({ content }: { content: AboutContent }) {
  return (
    <Section content={content} variant="about">
      <Box sx={aboutSx.grid}>
        <Box>
          <SectionTitle title={content.title} />
          <Typography component="p" sx={aboutSx.statement}>
            {content.statement.text}<br />{content.statement.accent}<span>.</span>
          </Typography>
        </Box>
        <Box>
          <Typography component="p" sx={sectionSx.lead}>{content.lead}</Typography>
          <Typography component="p" sx={[sectionSx.body, aboutSx.body]}>
            {content.description}
          </Typography>
          <Box sx={aboutSx.values}>
            {content.values.map((value) => (
              <Box key={value.title} sx={aboutSx.value}>
                <strong>{value.title}</strong><span>{value.description}</span>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
