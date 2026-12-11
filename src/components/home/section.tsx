import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { pageSx } from "./home.styles";
import { sectionCount, type SectionContent, type SectionTitle } from "@/data/home";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <Typography
      component="p"
      sx={light ? [pageSx.eyebrow, pageSx.eyebrowLight] : pageSx.eyebrow}
    >
      {children}
    </Typography>
  );
}

export function SectionTitle({ title }: { title: SectionTitle }) {
  return (
    <Typography component="h2" sx={pageSx.sectionTitle}>
      {title.text}<br /><span>{title.accent}</span>
    </Typography>
  );
}

export function SectionIntro({ title, description }: { title: SectionTitle; description: string }) {
  return (
    <Box sx={pageSx.sectionIntro}>
      <SectionTitle title={title} />
      <Typography component="p" sx={pageSx.bodyCopy}>{description}</Typography>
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
    <Box component="section" id={content.id} sx={[pageSx.section, pageSx[variant]]}>
      <Container maxWidth="xl" sx={pageSx.container}>
        <Box sx={pageSx.sectionHeading}>
          <Eyebrow><Box component="span" sx={pageSx.eyebrowDot} />{content.label}</Eyebrow>
          <Typography component="p" sx={pageSx.sectionIndex}>
            {content.number} / {String(sectionCount).padStart(2, "0")}
          </Typography>
        </Box>
        {children}
      </Container>
    </Box>
  );
}
