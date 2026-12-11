import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { Fragment } from "react";
import { pageSx } from "./home.styles";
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
    <Box component="footer" sx={pageSx.footer}>
      <Container maxWidth="xl" sx={pageSx.container}>
        <Box sx={pageSx.footerMain}>
          <Box>
            <Brand />
            <Typography component="p" sx={pageSx.footerDescription}>
              {content.description.map((line, index) => (
                <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>
              ))}
            </Typography>
          </Box>
          <Box sx={pageSx.footerLinks}>
            <Box component="span">{content.navigationLabel}</Box>
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </Box>
          <Box sx={pageSx.footerLinks}>
            <Box component="span">{content.contactLabel}</Box>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <Box component="span" sx={pageSx.footerLocation}>{contact.location}</Box>
          </Box>
        </Box>
        <Box sx={pageSx.footerBottom}>
          <span>© {new Date().getFullYear()} {content.copyright}</span>
          <span>{content.tagline}</span>
        </Box>
      </Container>
    </Box>
  );
}
