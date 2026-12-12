import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/components/home/home-page";
import SuggestionNavigation from "@/components/suggestions/suggestion-navigation";
import SuggestionTheme from "@/components/suggestions/suggestion-theme";
import { findSuggestion, suggestions } from "@/data/suggestions";

export const dynamicParams = false;

export function generateStaticParams() {
  return suggestions.map(({ slug }) => ({ suggestion: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[suggestion]">): Promise<Metadata> {
  const { suggestion } = await params;
  const design = findSuggestion(suggestion);
  if (!design) notFound();
  return {
    title: `${design.name} | Proposition OBI`,
    description: design.description,
    robots: { index: false, follow: false },
  };
}

export default async function SuggestionPage({ params }: PageProps<"/[suggestion]">) {
  const { suggestion } = await params;
  const design = findSuggestion(suggestion);
  if (!design) notFound();
  return (
    <>
      <SuggestionNavigation current={design} />
      <SuggestionTheme suggestion={design}><HomePage /></SuggestionTheme>
    </>
  );
}
