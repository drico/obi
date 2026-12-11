import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import { pageSx } from "./home.styles";
import type { PageLink } from "@/data/home";
import Brand from "./brand";

export default function SiteHeader({
  navigation,
  action,
}: {
  navigation: readonly PageLink[];
  action: PageLink;
}) {
  return (
    <Box component="header" sx={pageSx.siteHeader}>
      <Container maxWidth="xl" sx={[pageSx.container, pageSx.headerInner]}>
        <Brand />
        <Box component="nav" sx={pageSx.nav} aria-label="Navigation principale">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </Box>
        <Button href={action.href} variant="contained" sx={pageSx.headerContact}>
          {action.label} <span aria-hidden="true">↗</span>
        </Button>
      </Container>
    </Box>
  );
}
