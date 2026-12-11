import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function Home() {
  return (
    <Box component="main" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <Typography variant="overline" color="primary">
          Ouvrage Bleu Ingénierie
        </Typography>
        <Typography variant="h1" sx={{ mt: 2, typography: { xs: "h3", md: "h2" } }}>
          OBI
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
          Bureau d&apos;études en réseaux de chaleur et de froid.
        </Typography>
        <Typography sx={{ mt: 4 }}>
          Le site est en cours de construction.
        </Typography>
      </Container>
    </Box>
  );
}
