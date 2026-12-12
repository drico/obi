import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { contactSx } from "./contact-section.styles";
import { containerSx, lightButtonSx } from "./layout.styles";
import { sectionSx } from "./section.styles";
import type { HomeContent } from "@/data/home";
import { Eyebrow } from "./section";

export default function ContactSection({ content }: { content: HomeContent["contact"] }) {
  return (
    <Box component="section" id={content.id} sx={contactSx.root}>
      <Container maxWidth="xl" sx={[containerSx, contactSx.inner]}>
        <Box>
          <Eyebrow light>
            <Box component="span" sx={sectionSx.eyebrowDot} />{content.label}
          </Eyebrow>
          <Typography component="h2" sx={contactSx.title}>
            {content.title.text}<br /><span>{content.title.accent}</span>
          </Typography>
          <Typography component="p" sx={contactSx.description}>{content.description}</Typography>
        </Box>
        <Button href={content.action.href} variant="contained" sx={[lightButtonSx, contactSx.action]}>
          {content.action.label} <span aria-hidden="true">↗</span>
        </Button>
      </Container>
    </Box>
  );
}
