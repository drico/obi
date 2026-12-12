import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import { containerSx } from "./layout.styles";
import { headerSx } from "./site-header.styles";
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
    <Box component="header" sx={headerSx.root}>
      <Container maxWidth="xl" sx={[containerSx, headerSx.inner]}>
        <Brand />
        <Box component="nav" sx={headerSx.nav} aria-label="Navigation principale">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </Box>
        <Button href={action.href} variant="contained" sx={headerSx.action}>
          {action.label} <span aria-hidden="true">↗</span>
        </Button>
      </Container>
    </Box>
  );
}
