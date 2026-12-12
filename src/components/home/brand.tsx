import Box from "@mui/material/Box";
import Image from "next/image";
import { sitePath } from "@/lib/site-path";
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
        src={sitePath("/obi-logo.svg")}
        alt="OBI — Ouvrage Bleu Ingénierie"
        width={512}
        height={345}
        sizes="112px"
      />
    </Box>
  );
}
