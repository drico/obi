import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { pageSx } from "./page.styles";

const missions = [
  {
    number: "01",
    title: "Études de faisabilité",
    description:
      "Analyser le territoire, définir les tracés, dimensionner le réseau et estimer les travaux à prévoir.",
  },
  {
    number: "02",
    title: "Maîtrise d’œuvre",
    description:
      "Concevoir les ouvrages, préparer les consultations et suivre les travaux jusqu’à leur réception.",
  },
  {
    number: "03",
    title: "Assistance à maîtrise d’ouvrage",
    description:
      "Accompagner les maîtres d’ouvrage sur les aspects techniques, contractuels et organisationnels de leurs projets.",
  },
  {
    number: "04",
    title: "Études d’exécution",
    description:
      "Réaliser des études ciblées pour les entreprises chargées des travaux de réseaux de chaleur et de froid.",
  },
];

const navigation = [
  { label: "Notre expertise", href: "#expertise" },
  { label: "Nos missions", href: "#missions" },
  { label: "Références", href: "#references" },
  { label: "À propos", href: "#a-propos" },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Box
      component="a"
      href="#accueil"
      sx={light ? [pageSx.brand, pageSx.brandLight] : pageSx.brand}
      aria-label="OBI, retour à l’accueil"
    >
      <Box component="span" sx={pageSx.brandMark}>
        obi<Box component="span" sx={pageSx.brandMarkDot}>.</Box>
      </Box>
      <Box
        component="span"
        sx={
          light
            ? [pageSx.brandName, pageSx.brandNameLight]
            : pageSx.brandName
        }
      >
        OUVRAGE BLEU<br />INGÉNIERIE
      </Box>
    </Box>
  );
}

function NetworkIllustration() {
  return (
    <Box
      component="img"
      src="/network-illustration.svg"
      sx={pageSx.networkArt}
      alt=""
      aria-hidden="true"
    />
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <Typography
      component="p"
      sx={light ? [pageSx.eyebrow, pageSx.eyebrowLight] : pageSx.eyebrow}
    >
      {children}
    </Typography>
  );
}

function SectionHeading({ title, index }: { title: string; index: string }) {
  return (
    <Box sx={pageSx.sectionHeading}>
      <Eyebrow><Box component="span" sx={pageSx.eyebrowDot} />{title}</Eyebrow>
      <Typography component="p" sx={pageSx.sectionIndex}>{index} / 04</Typography>
    </Box>
  );
}

export default function Home() {
  return (
    <>
      <Box component="header" sx={pageSx.siteHeader}>
        <Container maxWidth="xl" sx={[pageSx.container, pageSx.headerInner]}>
          <Brand />
          <Box component="nav" sx={pageSx.nav} aria-label="Navigation principale">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </Box>
          <Button href="#contact" variant="contained" sx={pageSx.headerContact}>
            Parlons de votre projet <span aria-hidden="true">↗</span>
          </Button>
        </Container>
      </Box>

      <Box component="main" id="accueil">
        <Box component="section" sx={pageSx.hero}>
          <NetworkIllustration />
          <Container maxWidth="xl" sx={[pageSx.container, pageSx.heroInner]}>
            <Box sx={pageSx.heroCopy}>
              <Eyebrow light>
                Bureau d’études techniques <Box component="span" sx={pageSx.eyebrowRule} /> Paris
              </Eyebrow>
              <Typography component="h1" sx={pageSx.heroTitle}>
                L’énergie circule.<br />
                <span>Nous traçons</span><br />
                le chemin.
              </Typography>
              <Typography component="p" sx={pageSx.heroDescription}>
                Nous concevons et accompagnons la réalisation de réseaux de chaleur, de froid et de géothermie au service des territoires.
              </Typography>
              <Box sx={pageSx.heroActions}>
                <Button href="#expertise" variant="contained" sx={pageSx.buttonLight}>
                  Découvrir notre expertise <span aria-hidden="true">↗</span>
                </Button>
                <Box component="a" href="#missions" sx={pageSx.textLink}>
                  Nos missions <span aria-hidden="true">↓</span>
                </Box>
              </Box>
            </Box>
            <Box component="div" sx={pageSx.heroCaption} aria-hidden="true">
              <Box component="span" sx={pageSx.heroCaptionLine} />
              DE LA CONCEPTION<br />À LA RÉALISATION
            </Box>
          </Container>
          <Box component="div" sx={pageSx.heroBottom} aria-hidden="true">
            <span>INGÉNIERIE DES RÉSEAUX</span>
            <span>CHALEUR · FROID · GÉOTHERMIE</span>
          </Box>
        </Box>

        <Box component="section" id="expertise" sx={[pageSx.section, pageSx.expertise]}>
          <Container maxWidth="xl" sx={pageSx.container}>
            <SectionHeading title="Notre expertise" index="01" />
            <Box sx={pageSx.expertiseGrid}>
              <Typography component="h2" sx={pageSx.sectionTitle}>
                Relier les énergies<br /><span>aux territoires.</span>
              </Typography>
              <Box sx={pageSx.expertiseIntro}>
                <Typography component="p" sx={pageSx.lead}>
                  Derrière chaque réseau, il y a un territoire, des usages et des défis à comprendre.
                </Typography>
                <Typography component="p" sx={[pageSx.bodyCopy, pageSx.introBodyCopy]}>
                  Ouvrage Bleu Ingénierie est un bureau d’études VRD spécialisé dans les réseaux de chaleur urbains, de froid et de géothermie. De la sortie de la centrale à l’arrivée en sous-station, nous accompagnons les projets en milieu urbain.
                </Typography>
              </Box>
            </Box>
            <Box sx={pageSx.expertiseTypes}>
              {[
                ["01", "Réseaux de chaleur"],
                ["02", "Réseaux de froid"],
                ["03", "Géothermie"],
              ].map(([number, label], index) => (
                <Box
                  key={number}
                  sx={
                    index === 0
                      ? pageSx.expertiseType
                      : [pageSx.expertiseType, pageSx.expertiseTypeDivider]
                  }
                >
                  <Box component="span">{number}</Box>
                  <Typography component="h3">{label}</Typography>
                  <Box component="span" aria-hidden="true">↗</Box>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <Box component="section" id="missions" sx={[pageSx.section, pageSx.missions]}>
          <Container maxWidth="xl" sx={pageSx.container}>
            <SectionHeading title="Nos missions" index="02" />
            <Box sx={pageSx.missionsHeading}>
              <Typography component="h2" sx={pageSx.sectionTitle}>
                À chaque étape,<br /><span>à vos côtés.</span>
              </Typography>
              <Typography component="p" sx={pageSx.bodyCopy}>
                Une approche de proximité, des premières études à la réception des ouvrages.
              </Typography>
            </Box>
            <Box sx={pageSx.missionGrid}>
              {missions.map((mission) => (
                <Box component="article" sx={pageSx.missionCard} key={mission.number}>
                  <Box component="span" sx={pageSx.missionCardNumber}>{mission.number} /</Box>
                  <Box>
                    <Typography component="h3" sx={pageSx.missionCardTitle}>
                      {mission.title}
                    </Typography>
                    <Typography component="p" sx={pageSx.missionCardDescription}>
                      {mission.description}
                    </Typography>
                  </Box>
                  <Box component="span" sx={pageSx.missionCardArrow} aria-hidden="true">↗</Box>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <Box component="section" id="references" sx={[pageSx.section, pageSx.references]}>
          <Container maxWidth="xl" sx={pageSx.container}>
            <SectionHeading title="Nos références" index="03" />
            <Box sx={pageSx.referencesHeading}>
              <Typography component="h2" sx={pageSx.sectionTitle}>
                Des projets ancrés<br /><span>dans les territoires.</span>
              </Typography>
              <Typography component="p" sx={pageSx.bodyCopy}>
                Chaque projet est unique. Notre équipe met son expérience au service des enjeux techniques et des réalités du terrain.
              </Typography>
            </Box>
            <Box sx={pageSx.referenceGrid}>
              <Box component="article" sx={[pageSx.referenceCard, pageSx.referenceCardOne]}>
                <Box sx={pageSx.referenceCardTop}>
                  <span>RÉSEAUX DE CHALEUR</span><span>01 / 02</span>
                </Box>
                <Box>
                  <Typography component="p" sx={pageSx.referenceLocation}>ÎLE-DE-FRANCE</Typography>
                  <Typography component="h3" sx={pageSx.referenceTitle}>Plateau de Saclay</Typography>
                  <Typography component="p" sx={pageSx.referenceDescription}>
                    Extension et rénovation des réseaux et sous-stations de chaleur.
                  </Typography>
                </Box>
              </Box>
              <Box component="article" sx={[pageSx.referenceCard, pageSx.referenceCardTwo]}>
                <Box sx={pageSx.referenceCardTop}>
                  <span>RÉSEAUX DE CHALEUR</span><span>02 / 02</span>
                </Box>
                <Box>
                  <Typography component="p" sx={pageSx.referenceLocation}>SEINE-SAINT-DENIS</Typography>
                  <Typography component="h3" sx={pageSx.referenceTitle}>
                    Plaine Commune Énergie
                  </Typography>
                  <Typography component="p" sx={pageSx.referenceDescription}>
                    Missions de maîtrise d’œuvre sur les réseaux de chaleur.
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        <Box component="section" id="a-propos" sx={[pageSx.section, pageSx.about]}>
          <Container maxWidth="xl" sx={pageSx.container}>
            <SectionHeading title="L’esprit OBI" index="04" />
            <Box sx={pageSx.aboutGrid}>
              <Box>
                <Typography component="h2" sx={pageSx.sectionTitle}>
                  Une équipe engagée,<br /><span>du début à la fin.</span>
                </Typography>
                <Typography component="p" sx={pageSx.aboutLarge}>
                  La proximité fait<br />toute la différence<span>.</span>
                </Typography>
              </Box>
              <Box>
                <Typography component="p" sx={pageSx.lead}>
                  Créé en 2021, OBI réunit des compétences complémentaires autour d’une même exigence : faire avancer les projets avec rigueur et réactivité.
                </Typography>
                <Typography component="p" sx={[pageSx.bodyCopy, pageSx.aboutBodyCopy]}>
                  Les ingénieurs qui participent aux études restent impliqués pendant les travaux. Cette continuité permet de garder une connaissance fine du projet et de faciliter les échanges entre tous ses acteurs.
                </Typography>
                <Box sx={pageSx.aboutValues}>
                  <Box sx={pageSx.aboutValue}>
                    <strong>Proximité</strong><span>Une équipe à votre écoute</span>
                  </Box>
                  <Box sx={pageSx.aboutValue}>
                    <strong>Continuité</strong><span>Des études jusqu’au terrain</span>
                  </Box>
                  <Box sx={pageSx.aboutValue}>
                    <strong>Responsabilité</strong>
                    <span>Une attention portée à l’environnement et à la sécurité</span>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        <Box component="section" id="contact" sx={pageSx.contact}>
          <Container maxWidth="xl" sx={[pageSx.container, pageSx.contactInner]}>
            <Box>
              <Eyebrow light>
                <Box component="span" sx={pageSx.eyebrowDot} />Un projet en tête ?
              </Eyebrow>
              <Typography component="h2" sx={pageSx.contactTitle}>
                Construisons la suite<br /><span>ensemble.</span>
              </Typography>
              <Typography component="p" sx={pageSx.contactDescription}>
                Parlons de vos projets de réseaux de chaleur, de froid ou de géothermie.
              </Typography>
            </Box>
            <Button href="mailto:contact@bleu-ing.com" variant="contained" sx={pageSx.buttonLight}>
              Nous contacter <span aria-hidden="true">↗</span>
            </Button>
          </Container>
        </Box>
      </Box>

      <Box component="footer" sx={pageSx.footer}>
        <Container maxWidth="xl" sx={pageSx.container}>
          <Box sx={pageSx.footerMain}>
            <Box>
              <Brand light />
              <Typography component="p" sx={pageSx.footerDescription}>
                Bureau d’études techniques<br />Réseaux de chaleur, de froid et géothermie.
              </Typography>
            </Box>
            <Box sx={pageSx.footerLinks}>
              <Box component="span">EXPLORER</Box>
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>{item.label}</a>
              ))}
            </Box>
            <Box sx={pageSx.footerLinks}>
              <Box component="span">CONTACT</Box>
              <a href="mailto:contact@bleu-ing.com">contact@bleu-ing.com</a>
              <Box component="span" sx={pageSx.footerLocation}>Paris, France</Box>
            </Box>
          </Box>
          <Box sx={pageSx.footerBottom}>
            <span>© {new Date().getFullYear()} Ouvrage Bleu Ingénierie</span>
            <span>Concevoir les réseaux de demain.</span>
          </Box>
        </Container>
      </Box>
    </>
  );
}
