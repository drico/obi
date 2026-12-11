import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { pageSx } from "./home.styles";
import type { HomeContent } from "@/data/home";
import { Eyebrow } from "./section";

export default function HeroSection({ content }: { content: HomeContent["hero"] }) {
  return (
    <Box component="section" sx={pageSx.hero}>
      <Box
        component="img"
        src="/network-illustration.svg"
        sx={pageSx.networkArt}
        alt=""
        aria-hidden="true"
      />
      <Container maxWidth="xl" sx={[pageSx.container, pageSx.heroInner]}>
        <Box sx={pageSx.heroCopy}>
          <Eyebrow light>
            {content.profession} <Box component="span" sx={pageSx.eyebrowRule} /> {content.location}
          </Eyebrow>
          <Typography component="h1" sx={pageSx.heroTitle}>
            {content.title.opening}<br />
            <span>{content.title.accent}</span><br />
            {content.title.closing}
          </Typography>
          <Typography component="p" sx={pageSx.heroDescription}>{content.description}</Typography>
          <Box sx={pageSx.heroActions}>
            <Button href={content.primaryAction.href} variant="contained" sx={pageSx.buttonLight}>
              {content.primaryAction.label} <span aria-hidden="true">↗</span>
            </Button>
            <Box component="a" href={content.secondaryAction.href} sx={pageSx.textLink}>
              {content.secondaryAction.label} <span aria-hidden="true">↓</span>
            </Box>
          </Box>
        </Box>
        <Box sx={pageSx.heroCaption} aria-hidden="true">
          <Box component="span" sx={pageSx.heroCaptionLine} />
          {content.caption.opening}<br />{content.caption.closing}
        </Box>
      </Container>
      <Box sx={pageSx.heroBottom} aria-hidden="true">
        {content.topics.map((topic) => <span key={topic}>{topic}</span>)}
      </Box>
    </Box>
  );
}
