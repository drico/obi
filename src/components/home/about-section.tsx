import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { pageSx } from "./home.styles";
import type { AboutContent } from "@/data/home";
import Section, { SectionTitle } from "./section";

export default function AboutSection({ content }: { content: AboutContent }) {
  return (
    <Section content={content} variant="about">
      <Box sx={pageSx.aboutGrid}>
        <Box>
          <SectionTitle title={content.title} />
          <Typography component="p" sx={pageSx.aboutLarge}>
            {content.statement.text}<br />{content.statement.accent}<span>.</span>
          </Typography>
        </Box>
        <Box>
          <Typography component="p" sx={pageSx.lead}>{content.lead}</Typography>
          <Typography component="p" sx={[pageSx.bodyCopy, pageSx.aboutBodyCopy]}>
            {content.description}
          </Typography>
          <Box sx={pageSx.aboutValues}>
            {content.values.map((value) => (
              <Box key={value.title} sx={pageSx.aboutValue}>
                <strong>{value.title}</strong><span>{value.description}</span>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
