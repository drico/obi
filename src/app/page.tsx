import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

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
    <Box component="a" href="#accueil" className={`brand${light ? " brand--light" : ""}`} aria-label="OBI, retour à l’accueil">
      <span className="brand__mark">obi<span>.</span></span>
      <span className="brand__name">OUVRAGE BLEU<br />INGÉNIERIE</span>
    </Box>
  );
}

function NetworkIllustration() {
  return (
    <svg className="network-art" viewBox="0 0 760 620" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1">
        <path opacity=".2" d="M75 503 688 149M75 431 688 77M75 359 688 5M75 575 688 221M200 620 760 296M0 413 356 620M0 307 540 620M0 201 724 620M94 150 760 535M278 150 760 429M462 150 760 323" />
        <path opacity=".35" d="m291 238 96-55 96 55-96 56-96-56Zm0 0v75l96 56v-75m96-56v75l-96 56M506 345l72-42 72 42-72 42-72-42Zm0 0v64l72 42v-64m72-42v64l-72 42M146 376l68-39 68 39-68 39-68-39Zm0 0v57l68 39v-57m68-39v57l-68 39" />
        <path opacity=".2" d="M336 212v-78l51-29 51 29v78m-102-78 51 29 51-29m-51 29v78M537 326v-82l41-24 41 24v82m-82-82 41 24 41-24m-41 24v81" />
      </g>
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M-20 518 138 427l77 45 172-100 100 58 91-53 202 117" stroke="#44D6D0" strokeWidth="5" />
        <path d="M215 472v-57m172-43v-78m191 83v-47" stroke="#44D6D0" strokeWidth="5" />
        <path d="M-20 538 138 447l77 45 172-100 100 58 91-53 202 117" stroke="#F0B875" strokeWidth="3" />
      </g>
      <g fill="#B2F1E8">
        <circle cx="215" cy="415" r="6" /><circle cx="387" cy="294" r="6" /><circle cx="578" cy="330" r="6" />
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Box component="header" className="site-header">
        <Container maxWidth="xl" className="header-inner">
          <Brand />
          <Box component="nav" className="nav" aria-label="Navigation principale">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </Box>
          <Button href="#contact" variant="contained" className="header-contact">
            Parlons de votre projet <span aria-hidden="true">↗</span>
          </Button>
        </Container>
      </Box>

      <Box component="main" id="accueil">
        <Box component="section" className="hero">
          <NetworkIllustration />
          <Container maxWidth="xl" className="hero__inner">
            <Box className="hero__copy">
              <Typography component="p" className="eyebrow eyebrow--light">
                Bureau d’études techniques <span /> Paris
              </Typography>
              <Typography component="h1" className="hero__title">
                L’énergie circule.<br />
                <span>Nous traçons</span><br />
                le chemin.
              </Typography>
              <Typography component="p" className="hero__description">
                Nous concevons et accompagnons la réalisation de réseaux de chaleur, de froid et de géothermie au service des territoires.
              </Typography>
              <Box className="hero__actions">
                <Button href="#expertise" variant="contained" className="button-light">
                  Découvrir notre expertise <span aria-hidden="true">↗</span>
                </Button>
                <a href="#missions" className="text-link text-link--light">Nos missions <span aria-hidden="true">↓</span></a>
              </Box>
            </Box>
            <Box className="hero__caption" aria-hidden="true">
              <span className="hero__caption-line" />
              DE LA CONCEPTION<br />À LA RÉALISATION
            </Box>
          </Container>
          <Box className="hero__bottom" aria-hidden="true">
            <span>INGÉNIERIE DES RÉSEAUX</span>
            <span>CHALEUR · FROID · GÉOTHERMIE</span>
          </Box>
        </Box>

        <Box component="section" id="expertise" className="section expertise">
          <Container maxWidth="xl">
            <Box className="section-heading">
              <Typography component="p" className="eyebrow"><span className="eyebrow__dot" /> Notre expertise</Typography>
              <Typography component="p" className="section-index">01 / 04</Typography>
            </Box>
            <Box className="expertise__grid">
              <Typography component="h2" className="section-title">
                Relier les énergies<br /><span>aux territoires.</span>
              </Typography>
              <Box className="expertise__intro">
                <Typography component="p" className="lead">
                  Derrière chaque réseau, il y a un territoire, des usages et des défis à comprendre.
                </Typography>
                <Typography component="p" className="body-copy">
                  Ouvrage Bleu Ingénierie est un bureau d’études VRD spécialisé dans les réseaux de chaleur urbains, de froid et de géothermie. De la sortie de la centrale à l’arrivée en sous-station, nous accompagnons les projets en milieu urbain.
                </Typography>
              </Box>
            </Box>
            <Box className="expertise-types">
              {[
                ["01", "Réseaux de chaleur"],
                ["02", "Réseaux de froid"],
                ["03", "Géothermie"],
              ].map(([number, label]) => (
                <Box key={number} className="expertise-type">
                  <span>{number}</span><Typography component="h3">{label}</Typography><span aria-hidden="true">↗</span>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <Box component="section" id="missions" className="section missions">
          <Container maxWidth="xl">
            <Box className="section-heading">
              <Typography component="p" className="eyebrow"><span className="eyebrow__dot" /> Nos missions</Typography>
              <Typography component="p" className="section-index">02 / 04</Typography>
            </Box>
            <Box className="missions__heading">
              <Typography component="h2" className="section-title">À chaque étape,<br /><span>à vos côtés.</span></Typography>
              <Typography component="p" className="body-copy">
                Une approche de proximité, des premières études à la réception des ouvrages.
              </Typography>
            </Box>
            <Box className="mission-grid">
              {missions.map((mission) => (
                <Box component="article" className="mission-card" key={mission.number}>
                  <span className="mission-card__number">{mission.number} /</span>
                  <Box>
                    <Typography component="h3">{mission.title}</Typography>
                    <Typography component="p">{mission.description}</Typography>
                  </Box>
                  <span className="mission-card__arrow" aria-hidden="true">↗</span>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <Box component="section" id="references" className="section references">
          <Container maxWidth="xl">
            <Box className="section-heading">
              <Typography component="p" className="eyebrow"><span className="eyebrow__dot" /> Nos références</Typography>
              <Typography component="p" className="section-index">03 / 04</Typography>
            </Box>
            <Box className="references__heading">
              <Typography component="h2" className="section-title">Des projets ancrés<br /><span>dans les territoires.</span></Typography>
              <Typography component="p" className="body-copy">
                Chaque projet est unique. Notre équipe met son expérience au service des enjeux techniques et des réalités du terrain.
              </Typography>
            </Box>
            <Box className="reference-grid">
              <Box component="article" className="reference-card reference-card--one">
                <Box className="reference-card__top"><span>RÉSEAUX DE CHALEUR</span><span>01 / 02</span></Box>
                <Box><Typography component="p">ÎLE-DE-FRANCE</Typography><Typography component="h3">Plateau de Saclay</Typography><Typography component="p">Extension et rénovation des réseaux et sous-stations de chaleur.</Typography></Box>
              </Box>
              <Box component="article" className="reference-card reference-card--two">
                <Box className="reference-card__top"><span>RÉSEAUX DE CHALEUR</span><span>02 / 02</span></Box>
                <Box><Typography component="p">SEINE-SAINT-DENIS</Typography><Typography component="h3">Plaine Commune Énergie</Typography><Typography component="p">Missions de maîtrise d’œuvre sur les réseaux de chaleur.</Typography></Box>
              </Box>
            </Box>
          </Container>
        </Box>

        <Box component="section" id="a-propos" className="section about">
          <Container maxWidth="xl">
            <Box className="section-heading">
              <Typography component="p" className="eyebrow"><span className="eyebrow__dot" /> L’esprit OBI</Typography>
              <Typography component="p" className="section-index">04 / 04</Typography>
            </Box>
            <Box className="about__grid">
              <Box>
                <Typography component="h2" className="section-title">Une équipe engagée,<br /><span>du début à la fin.</span></Typography>
                <Typography component="p" className="about__large">La proximité fait<br />toute la différence<span>.</span></Typography>
              </Box>
              <Box className="about__copy">
                <Typography component="p" className="lead">
                  Créé en 2021, OBI réunit des compétences complémentaires autour d’une même exigence : faire avancer les projets avec rigueur et réactivité.
                </Typography>
                <Typography component="p" className="body-copy">
                  Les ingénieurs qui participent aux études restent impliqués pendant les travaux. Cette continuité permet de garder une connaissance fine du projet et de faciliter les échanges entre tous ses acteurs.
                </Typography>
                <Box className="about-values">
                  <Box><strong>Proximité</strong><span>Une équipe à votre écoute</span></Box>
                  <Box><strong>Continuité</strong><span>Des études jusqu’au terrain</span></Box>
                  <Box><strong>Responsabilité</strong><span>Une attention portée à l’environnement et à la sécurité</span></Box>
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        <Box component="section" id="contact" className="contact">
          <Container maxWidth="xl" className="contact__inner">
            <Box>
              <Typography component="p" className="eyebrow eyebrow--light"><span className="eyebrow__dot" /> Un projet en tête ?</Typography>
              <Typography component="h2">Construisons la suite<br /><span>ensemble.</span></Typography>
              <Typography component="p" className="contact__description">Parlons de vos projets de réseaux de chaleur, de froid ou de géothermie.</Typography>
            </Box>
            <Button href="mailto:contact@bleu-ing.com" variant="contained" className="button-light">
              Nous contacter <span aria-hidden="true">↗</span>
            </Button>
          </Container>
        </Box>
      </Box>

      <Box component="footer" className="footer">
        <Container maxWidth="xl">
          <Box className="footer__main">
            <Box><Brand light /><Typography component="p">Bureau d’études techniques<br />Réseaux de chaleur, de froid et géothermie.</Typography></Box>
            <Box className="footer__links">
              <span>EXPLORER</span>
              {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            </Box>
            <Box className="footer__links">
              <span>CONTACT</span>
              <a href="mailto:contact@bleu-ing.com">contact@bleu-ing.com</a>
              <span className="footer__location">Paris, France</span>
            </Box>
          </Box>
          <Box className="footer__bottom"><span>© {new Date().getFullYear()} Ouvrage Bleu Ingénierie</span><span>Concevoir les réseaux de demain.</span></Box>
        </Container>
      </Box>
    </>
  );
}
