import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { containerSx } from "./layout.styles";
import { sectionSx } from "./section.styles";
import { sectionCount, type SectionContent, type SectionTitle } from "@/data/home";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <Typography
      component="p"
      sx={light ? [sectionSx.eyebrow, sectionSx.eyebrowLight] : sectionSx.eyebrow}
    >
      {children}
    </Typography>
  );
}

export function SectionTitle({ title }: { title: SectionTitle }) {
  return (
    <Typography component="h2" sx={sectionSx.title}>
      {title.text}<br /><span>{title.accent}</span>
    </Typography>
  );
}

export function SectionIntro({ title, description }: { title: SectionTitle; description: string }) {
  return (
    <Box sx={sectionSx.intro}>
      <SectionTitle title={title} />
      <Typography component="p" sx={sectionSx.body}>{description}</Typography>
    </Box>
  );
}

export default function Section({
  content,
  variant,
  children,
}: {
  content: SectionContent;
  variant: "expertise" | "missions" | "references" | "about";
  children: ReactNode;
}) {
  return (
    <Box component="section" id={content.id} sx={[sectionSx.root, sectionSx.backgrounds[variant]]}>
      <Container maxWidth="xl" sx={containerSx}>
        <Box sx={sectionSx.heading}>
          <Eyebrow><Box component="span" sx={sectionSx.eyebrowDot} />{content.label}</Eyebrow>
          <Typography component="p" sx={sectionSx.index}>
            {content.number} / {String(sectionCount).padStart(2, "0")}
          </Typography>
        </Box>
        {children}
      </Container>
    </Box>
  );
}
