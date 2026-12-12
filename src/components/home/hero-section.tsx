import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { sitePath } from "@/lib/site-path";
import { heroSx } from "./hero-section.styles";
import { containerSx, lightButtonSx } from "./layout.styles";
import { sectionSx } from "./section.styles";
import type { HomeContent } from "@/data/home";
import { Eyebrow } from "./section";

export default function HeroSection({ content }: { content: HomeContent["hero"] }) {
  return (
    <Box component="section" sx={heroSx.root}>
      <Box
        component="img"
        src={sitePath("/network-illustration.svg")}
        sx={heroSx.art}
        alt=""
        aria-hidden="true"
      />
      <Container maxWidth="xl" sx={[containerSx, heroSx.inner]}>
        <Box sx={heroSx.copy}>
          <Box sx={heroSx.eyebrow}>
            <Eyebrow light>
              {content.profession} <Box component="span" sx={sectionSx.eyebrowRule} /> {content.location}
            </Eyebrow>
          </Box>
          <Typography component="h1" sx={heroSx.title}>
            {content.title.opening}<br />
            <span>{content.title.accent}</span><br />
            {content.title.closing}
          </Typography>
          <Typography component="p" sx={heroSx.description}>{content.description}</Typography>
          <Box sx={heroSx.actions}>
            <Button href={content.primaryAction.href} variant="contained" sx={lightButtonSx}>
              {content.primaryAction.label} <span aria-hidden="true">↗</span>
            </Button>
            <Box component="a" href={content.secondaryAction.href} sx={heroSx.textLink}>
              {content.secondaryAction.label} <span aria-hidden="true">↓</span>
            </Box>
          </Box>
        </Box>
        <Box sx={heroSx.caption} aria-hidden="true">
          <Box component="span" sx={heroSx.captionLine} />
          {content.caption.opening}<br />{content.caption.closing}
        </Box>
      </Container>
      <Box sx={heroSx.bottom} aria-hidden="true">
        {content.topics.map((topic) => <span key={topic}>{topic}</span>)}
      </Box>
    </Box>
  );
}
