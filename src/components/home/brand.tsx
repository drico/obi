import Box from "@mui/material/Box";
import Image from "next/image";
import { brandSx } from "./brand.styles";

export default function Brand() {
  return (
    <Box
      component="a"
      href="#accueil"
      sx={brandSx}
      aria-label="OBI, retour à l’accueil"
    >
      <Image
        src="/obi-logo.svg"
        alt="OBI — Ouvrage Bleu Ingénierie"
        width={512}
        height={345}
        sizes="112px"
      />
    </Box>
  );
}
