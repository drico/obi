export interface SectionTitle {
  text: string;
  accent: string;
}

export interface SectionContent {
  id: string;
  number: string;
  label: string;
  navigationLabel?: string;
  title: SectionTitle;
}

export interface NumberedItem {
  number: string;
  title?: string;
  description?: string;
}

export interface Reference {
  id: string;
  category: string;
  location: string;
  title: string;
  description: string;
  appearance: "one" | "two";
}

export interface ExpertiseContent extends SectionContent {
  lead: string;
  description: string;
  items: NumberedItem[];
}

export interface MissionsContent extends SectionContent {
  description: string;
  items: NumberedItem[];
}

export interface ReferencesContent extends SectionContent {
  description: string;
  items: Reference[];
}

export interface AboutContent extends SectionContent {
  statement: SectionTitle;
  lead: string;
  description: string;
  values: { title: string; description: string }[];
}

export interface PageLink {
  label: string;
  href: string;
}

export interface HomeContent {
  hero: {
    profession: string;
    location: string;
    title: { opening: string; accent: string; closing: string };
    description: string;
    primaryAction: PageLink;
    secondaryAction: PageLink;
    caption: { opening: string; closing: string };
    topics: string[];
  };
  sections: {
    expertise: ExpertiseContent;
    missions: MissionsContent;
    references: ReferencesContent;
    about: AboutContent;
  };
  contact: {
    id: string;
    label: string;
    title: SectionTitle;
    description: string;
    action: PageLink;
    headerAction: PageLink;
    email: string;
    location: string;
  };
  footer: {
    description: string[];
    navigationLabel: string;
    contactLabel: string;
    copyright: string;
    tagline: string;
  };
}

export const homeData: HomeContent = {
  hero: {
    profession: "Bureau d’études techniques",
    location: "Paris",
    title: {
      opening: "L’énergie circule.",
      accent: "Nous traçons",
      closing: "le chemin.",
    },
    description:
      "Nous concevons et accompagnons la réalisation de réseaux de chaleur, de froid et de géothermie au service des territoires.",
    primaryAction: { label: "Découvrir notre expertise", href: "#expertise" },
    secondaryAction: { label: "Nos missions", href: "#missions" },
    caption: { opening: "DE LA CONCEPTION", closing: "À LA RÉALISATION" },
    topics: ["INGÉNIERIE DES RÉSEAUX", "CHALEUR · FROID · GÉOTHERMIE"],
  },
  sections: {
    expertise: {
      id: "expertise",
      number: "01",
      label: "Notre expertise",
      title: { text: "Relier les énergies", accent: "aux territoires." },
      lead: "Derrière chaque réseau, il y a un territoire, des usages et des défis à comprendre.",
      description:
        "Ouvrage Bleu Ingénierie est un bureau d’études VRD spécialisé dans les réseaux de chaleur urbains, de froid et de géothermie. De la sortie de la centrale à l’arrivée en sous-station, nous accompagnons les projets en milieu urbain.",
      items: [
        { number: "01", title: "Réseaux de chaleur" },
        { number: "02", title: "Réseaux de froid" },
        { number: "03", title: "Géothermie" },
      ],
    },
    missions: {
      id: "missions",
      number: "02",
      label: "Nos missions",
      title: { text: "À chaque étape,", accent: "à vos côtés." },
      description:
        "Une approche de proximité, des premières études à la réception des ouvrages.",
      items: [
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
      ],
    },
    references: {
      id: "references",
      number: "03",
      label: "Nos références",
      navigationLabel: "Références",
      title: { text: "Des projets ancrés", accent: "dans les territoires." },
      description:
        "Chaque projet est unique. Notre équipe met son expérience au service des enjeux techniques et des réalités du terrain.",
      items: [
        {
          id: "saclay",
          category: "RÉSEAUX DE CHALEUR",
          location: "ÎLE-DE-FRANCE",
          title: "Plateau de Saclay",
          description: "Extension et rénovation des réseaux et sous-stations de chaleur.",
          appearance: "one",
        },
        {
          id: "plaine-commune",
          category: "RÉSEAUX DE CHALEUR",
          location: "SEINE-SAINT-DENIS",
          title: "Plaine Commune Énergie",
          description: "Missions de maîtrise d’œuvre sur les réseaux de chaleur.",
          appearance: "two",
        },
      ],
    },
    about: {
      id: "a-propos",
      number: "04",
      label: "L’esprit OBI",
      navigationLabel: "À propos",
      title: { text: "Une équipe engagée,", accent: "du début à la fin." },
      statement: { text: "La proximité fait", accent: "toute la différence" },
      lead: "Créé en 2021, OBI réunit des compétences complémentaires autour d’une même exigence : faire avancer les projets avec rigueur et réactivité.",
      description:
        "Les ingénieurs qui participent aux études restent impliqués pendant les travaux. Cette continuité permet de garder une connaissance fine du projet et de faciliter les échanges entre tous ses acteurs.",
      values: [
        { title: "Proximité", description: "Une équipe à votre écoute" },
        { title: "Continuité", description: "Des études jusqu’au terrain" },
        {
          title: "Responsabilité",
          description: "Une attention portée à l’environnement et à la sécurité",
        },
      ],
    },
  },
  contact: {
    id: "contact",
    label: "Un projet en tête ?",
    title: { text: "Construisons la suite", accent: "ensemble." },
    description: "Parlons de vos projets de réseaux de chaleur, de froid ou de géothermie.",
    action: { label: "Nous contacter", href: "mailto:contact@bleu-ing.com" },
    headerAction: { label: "Parlons de votre projet", href: "#contact" },
    email: "contact@bleu-ing.com",
    location: "Paris, France",
  },
  footer: {
    description: ["Bureau d’études techniques", "Réseaux de chaleur, de froid et géothermie."],
    navigationLabel: "EXPLORER",
    contactLabel: "CONTACT",
    copyright: "Ouvrage Bleu Ingénierie",
    tagline: "Concevoir les réseaux de demain.",
  },
};

export const navigation: PageLink[] = Object.values(homeData.sections).map(
  ({ id, label, navigationLabel }) => ({
    label: navigationLabel ?? label,
    href: `#${id}`,
  }),
);

export const sectionCount = Object.keys(homeData.sections).length;
