import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { pageSx } from "./home.styles";
import type { HomeContent } from "@/data/home";
import { Eyebrow } from "./section";

export default function ContactSection({ content }: { content: HomeContent["contact"] }) {
  return (
    <Box component="section" id={content.id} sx={pageSx.contact}>
      <Container maxWidth="xl" sx={[pageSx.container, pageSx.contactInner]}>
        <Box>
          <Eyebrow light>
            <Box component="span" sx={pageSx.eyebrowDot} />{content.label}
          </Eyebrow>
          <Typography component="h2" sx={pageSx.contactTitle}>
            {content.title.text}<br /><span>{content.title.accent}</span>
          </Typography>
          <Typography component="p" sx={pageSx.contactDescription}>{content.description}</Typography>
        </Box>
        <Button href={content.action.href} variant="contained" sx={pageSx.buttonLight}>
          {content.action.label} <span aria-hidden="true">↗</span>
        </Button>
      </Container>
    </Box>
  );
}
