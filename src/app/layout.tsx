import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import { ThemeProvider } from "@mui/material/styles";
import theme from "@/theme";

export const metadata: Metadata = {
  title: "OBI | Ouvrage Bleu Ingénierie",
  description: "Ouvrage Bleu Ingénierie accompagne vos projets de réseaux de chaleur, de froid et de géothermie, des études à la réalisation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <GlobalStyles
              styles={{
                html: { scrollBehavior: "smooth" },
                a: { color: "inherit" },
                "section[id]": { scrollMarginTop: "88px" },
                ":focus-visible": {
                  outline: "3px solid #25bdb2",
                  outlineOffset: "4px",
                },
              }}
            />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
