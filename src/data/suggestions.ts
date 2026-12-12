export interface GraphicSuggestion {
  slug: string;
  name: string;
  description: string;
  bodyFont: string;
  headingFont: string;
  spacing: number;
  headingWeight: number;
  headingTracking: string;
  heroSize: number;
  centered: boolean;
  radius: number;
  buttonRadius: number;
  shadow: string;
  topBorder: boolean;
  artOpacity: number;
  colors: {
    ink: string;
    muted: string;
    accent: string;
    paper: string;
    tint: string;
    line: string;
    dark: string;
    hero: string;
    heroText: string;
    heroAccent: string;
    button: string;
    buttonText: string;
  };
}

export const suggestions = [
  {
    slug: "suggestion1", name: "Bleu institutionnel",
    description: "Marine et bleu franc, sans-serif sobre, lignes nettes : une ingénierie rassurante et structurée.",
    bodyFont: "Arial, Helvetica, sans-serif", headingFont: "Arial, Helvetica, sans-serif",
    spacing: 8, headingWeight: 700, headingTracking: "-.045em", heroSize: 76,
    centered: false, radius: 0, buttonRadius: 2, shadow: "none", topBorder: true, artOpacity: 0.6,
    colors: {
      ink: "#153451", muted: "#52677b", accent: "#235e9b", paper: "#ffffff",
      tint: "#edf3f8", line: "#cddbe7", dark: "#102b45",
      hero: "linear-gradient(120deg, #153451, #285c87)", heroText: "#ffffff",
      heroAccent: "#a9d5ff", button: "#d8eaff", buttonText: "#153451",
    },
  },
  {
    slug: "suggestion2", name: "Atelier éditorial",
    description: "Papier crème, terracotta et titres à empattements : une approche humaine, précise et intemporelle.",
    bodyFont: "Arial, Helvetica, sans-serif", headingFont: "Georgia, 'Times New Roman', serif",
    spacing: 9, headingWeight: 400, headingTracking: "-.025em", heroSize: 82,
    centered: false, radius: 0, buttonRadius: 0, shadow: "none", topBorder: false, artOpacity: 0.12,
    colors: {
      ink: "#392d27", muted: "#736157", accent: "#a34d32", paper: "#fffcf5",
      tint: "#f1e8dc", line: "#d3c2b0", dark: "#392d27",
      hero: "#f1e8dc", heroText: "#392d27", heroAccent: "#a34d32",
      button: "#392d27", buttonText: "#ffffff",
    },
  },
  {
    slug: "suggestion3", name: "Forêt durable",
    description: "Verts profonds, sauge et formes douces : une identité tournée vers les territoires et la transition énergétique.",
    bodyFont: "'Trebuchet MS', Arial, sans-serif", headingFont: "'Trebuchet MS', Arial, sans-serif",
    spacing: 8.5, headingWeight: 700, headingTracking: "-.035em", heroSize: 72,
    centered: false, radius: 16, buttonRadius: 24, shadow: "none", topBorder: false, artOpacity: 0.4,
    colors: {
      ink: "#254536", muted: "#566b5b", accent: "#427657", paper: "#fbfcf7",
      tint: "#eaf0df", line: "#c6d4ba", dark: "#1f3b2e",
      hero: "radial-gradient(ellipse at 85% 30%, #496d45, #254536 70%)",
      heroText: "#ffffff", heroAccent: "#d2e9aa", button: "#d2e9aa", buttonText: "#254536",
    },
  },
  {
    slug: "suggestion4", name: "Minéral",
    description: "Noir, blanc et gris, typographie dense et cadres fins : une lecture architecturale, sans effets décoratifs.",
    bodyFont: "Arial, Helvetica, sans-serif", headingFont: "'Arial Black', Arial, sans-serif",
    spacing: 7.5, headingWeight: 900, headingTracking: "-.06em", heroSize: 84,
    centered: false, radius: 0, buttonRadius: 0, shadow: "none", topBorder: true, artOpacity: 0.08,
    colors: {
      ink: "#242424", muted: "#626262", accent: "#555555", paper: "#ffffff",
      tint: "#eeeeec", line: "#c9c9c6", dark: "#242424",
      hero: "#eeeeec", heroText: "#242424", heroAccent: "#626262",
      button: "#242424", buttonText: "#ffffff",
    },
  },
  {
    slug: "suggestion5", name: "Énergie électrique",
    description: "Bleu nuit, jaune vif et grands titres centrés : une piste expressive, dynamique et technologique.",
    bodyFont: "Arial, Helvetica, sans-serif", headingFont: "'Arial Black', Arial, sans-serif",
    spacing: 8, headingWeight: 900, headingTracking: "-.055em", heroSize: 88,
    centered: true, radius: 8, buttonRadius: 8, shadow: "none", topBorder: true, artOpacity: 0.22,
    colors: {
      ink: "#16213e", muted: "#536078", accent: "#38548d", paper: "#ffffff",
      tint: "#edf0fa", line: "#ced5ec", dark: "#101830",
      hero: "radial-gradient(ellipse at 50% 100%, #253b78, #101830 75%)",
      heroText: "#ffffff", heroAccent: "#ffe270", button: "#ffe270", buttonText: "#16213e",
    },
  },
  {
    slug: "suggestion6", name: "Littoral",
    description: "Bleu lumineux, surfaces aérées et cartes arrondies : une présentation ouverte, claire et accessible.",
    bodyFont: "Verdana, Geneva, sans-serif", headingFont: "'Trebuchet MS', Arial, sans-serif",
    spacing: 9, headingWeight: 700, headingTracking: "-.025em", heroSize: 72,
    centered: true, radius: 24, buttonRadius: 32,
    shadow: "0 10px 30px rgba(21, 81, 112, .08)", topBorder: false, artOpacity: 0.18,
    colors: {
      ink: "#154360", muted: "#506d7a", accent: "#147d9e", paper: "#ffffff",
      tint: "#eaf7fa", line: "#c7e4ec", dark: "#154360",
      hero: "linear-gradient(160deg, #eaf7fa, #cfeef5)", heroText: "#154360",
      heroAccent: "#147d9e", button: "#154360", buttonText: "#ffffff",
    },
  },
  {
    slug: "suggestion7", name: "Bureau technique",
    description: "Orange signal, anthracite et titres monospace : une charte technique inspirée des plans et du terrain.",
    bodyFont: "Arial, Helvetica, sans-serif", headingFont: "'Courier New', Courier, monospace",
    spacing: 7, headingWeight: 700, headingTracking: "-.05em", heroSize: 74,
    centered: false, radius: 0, buttonRadius: 0, shadow: "none", topBorder: true, artOpacity: 0.7,
    colors: {
      ink: "#29343c", muted: "#586873", accent: "#ac4f1e", paper: "#ffffff",
      tint: "#f0f2f2", line: "#c8d0d3", dark: "#202c34",
      hero: "repeating-linear-gradient(0deg, transparent, transparent 39px, #ffffff0b 40px), repeating-linear-gradient(90deg, #202c34, #202c34 39px, #ffffff0b 40px)",
      heroText: "#ffffff", heroAccent: "#ffb77c", button: "#ffb77c", buttonText: "#202c34",
    },
  },
  {
    slug: "suggestion8", name: "Patrimoine contemporain",
    description: "Bordeaux, ivoire et empattements affirmés : une identité de cabinet, élégante sans être froide.",
    bodyFont: "Arial, Helvetica, sans-serif", headingFont: "Cambria, Georgia, serif",
    spacing: 8.5, headingWeight: 400, headingTracking: "-.03em", heroSize: 86,
    centered: true, radius: 0, buttonRadius: 2, shadow: "none", topBorder: false, artOpacity: 0.1,
    colors: {
      ink: "#4b2939", muted: "#775f69", accent: "#8d415b", paper: "#fffaf4",
      tint: "#f4e9e7", line: "#dfc9cb", dark: "#432333",
      hero: "#432333", heroText: "#fffaf4", heroAccent: "#eac0b4",
      button: "#f4e2d4", buttonText: "#432333",
    },
  },
  {
    slug: "suggestion9", name: "Nordique",
    description: "Sable, pétrole et typographie légère : une piste calme, minimaliste et généreuse en espace.",
    bodyFont: "'Trebuchet MS', Arial, sans-serif", headingFont: "'Trebuchet MS', Arial, sans-serif",
    spacing: 10, headingWeight: 400, headingTracking: "-.035em", heroSize: 78,
    centered: false, radius: 12, buttonRadius: 32, shadow: "none", topBorder: false, artOpacity: 0.12,
    colors: {
      ink: "#304f53", muted: "#5d7473", accent: "#426e70", paper: "#fcfaf5",
      tint: "#efeee4", line: "#d4d8cd", dark: "#304f53",
      hero: "#efeee4", heroText: "#304f53", heroAccent: "#426e70",
      button: "#304f53", buttonText: "#ffffff",
    },
  },
  {
    slug: "suggestion10", name: "Innovation douce",
    description: "Prune, lavande et volumes arrondis : une lecture contemporaine, accueillante et tournée vers l’avenir.",
    bodyFont: "Arial, Helvetica, sans-serif", headingFont: "'Trebuchet MS', Arial, sans-serif",
    spacing: 8, headingWeight: 700, headingTracking: "-.04em", heroSize: 80,
    centered: true, radius: 28, buttonRadius: 28,
    shadow: "0 8px 28px rgba(67, 42, 99, .08)", topBorder: false, artOpacity: 0.2,
    colors: {
      ink: "#432a63", muted: "#71637e", accent: "#784fa0", paper: "#ffffff",
      tint: "#f1eafa", line: "#dfd0ef", dark: "#38204f",
      hero: "radial-gradient(ellipse at 30% 10%, #f6eefa, #ded3f0 85%)",
      heroText: "#432a63", heroAccent: "#784fa0", button: "#432a63", buttonText: "#ffffff",
    },
  },
] satisfies GraphicSuggestion[];

export function findSuggestion(slug: string) {
  return suggestions.find((suggestion) => suggestion.slug === slug);
}
