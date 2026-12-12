import Box from "@mui/material/Box";
import AboutSection from "@/components/home/about-section";
import ContactSection from "@/components/home/contact-section";
import ExpertiseSection from "@/components/home/expertise-section";
import HeroSection from "@/components/home/hero-section";
import MissionsSection from "@/components/home/missions-section";
import ReferencesSection from "@/components/home/references-section";
import SiteFooter from "@/components/home/site-footer";
import SiteHeader from "@/components/home/site-header";
import { homeData, navigation } from "@/data/home";

export default function HomePage() {
  const { hero, sections, contact, footer } = homeData;

  return (
    <>
      <SiteHeader navigation={navigation} action={contact.headerAction} />
      <Box component="main" id="accueil">
        <HeroSection content={hero} />
        <ExpertiseSection content={sections.expertise} />
        <MissionsSection content={sections.missions} />
        <ReferencesSection content={sections.references} />
        <AboutSection content={sections.about} />
        <ContactSection content={contact} />
      </Box>
      <SiteFooter content={footer} contact={contact} navigation={navigation} />
    </>
  );
}
