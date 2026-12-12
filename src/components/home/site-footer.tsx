import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { Fragment } from "react";
import { containerSx } from "./layout.styles";
import { footerSx } from "./site-footer.styles";
import type { HomeContent, PageLink } from "@/data/home";
import Brand from "./brand";

export default function SiteFooter({
  content,
  contact,
  navigation,
}: {
  content: HomeContent["footer"];
  contact: HomeContent["contact"];
  navigation: readonly PageLink[];
}) {
  return (
    <Box component="footer" sx={footerSx.root}>
      <Container maxWidth="xl" sx={containerSx}>
        <Box sx={footerSx.main}>
          <Box>
            <Brand />
            <Typography component="p" sx={footerSx.description}>
              {content.description.map((line, index) => (
                <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>
              ))}
            </Typography>
          </Box>
          <Box sx={footerSx.links}>
            <Box component="span">{content.navigationLabel}</Box>
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </Box>
          <Box sx={footerSx.links}>
            <Box component="span">{content.contactLabel}</Box>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <Box component="span" sx={footerSx.location}>{contact.location}</Box>
          </Box>
        </Box>
        <Box sx={footerSx.bottom}>
          <span>© {new Date().getFullYear()} {content.copyright}</span>
          <span>{content.tagline}</span>
        </Box>
      </Container>
    </Box>
  );
}
