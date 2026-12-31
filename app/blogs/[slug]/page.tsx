import { Suspense } from "react";
import theJarThatWasAlmostEmpty from "@/blogs/theJarThatWasAlmostEmpty";
import thePriceThatWasAlmost1000 from "@/blogs/thePriceThatWasAlmost1000";
import theDecoyEffectHowAThirdOptionSteersYourChoice from "@/blogs/theDecoyEffectHowAThirdOptionSteersYourChoice";
import wouldYouBuyItIfNobodyElseDid from "@/blogs/wouldYouBuyItIfNobodyElseDid";
import whyFreeGiftsMakeYouWantToGiveBack from "@/blogs/whyFreeGiftsMakeYouWantToGiveBack";
import lossAversionTheTacticBusinessesUseToMakeYouSpend from "@/blogs/lossAversionTheTacticBusinessesUseToMakeYouSpend";
import apesAtTheGatesAnEntrepreneurialAndPsychologicalAnalysisOfTheGameStopShortSqueeze from "@/blogs/apesAtTheGatesAnEntrepreneurialAndPsychologicalAnalysisOfTheGameStopShortSqueeze";

export const instant = false;

const blogs = {
  "the-jar-that-was-almost-empty": theJarThatWasAlmostEmpty,
  "the-price-that-was-almost-1000": thePriceThatWasAlmost1000,
  "the-decoy-effect-how-a-third-option-steers-your-choice":
    theDecoyEffectHowAThirdOptionSteersYourChoice,
  "would-you-buy-it-if-nobody-else-did": wouldYouBuyItIfNobodyElseDid,
  "why-free-gifts-make-you-want-to-give-back":
    whyFreeGiftsMakeYouWantToGiveBack,
  "loss-aversion-the-tactic-businesses-use-to-make-you-spend":
    lossAversionTheTacticBusinessesUseToMakeYouSpend,
  "apes-at-the-gates-an-entrepreneurial-and-psychological-analysis-of-the-gamestop-short-squeeze":
    apesAtTheGatesAnEntrepreneurialAndPsychologicalAnalysisOfTheGameStopShortSqueeze,
};

export function generateStaticParams() {
  return Object.keys(blogs).map((slug) => ({
    slug,
  }));
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const Blog = blogs[slug as keyof typeof blogs];

  if (!Blog) {
    return <h1>Blog not found</h1>;
  }

  return (
    <main>
      <Suspense
        fallback={
          <div className="min-h-screen bg-neutral-950 px-4 py-8 text-neutral-300">
            Loading article...
          </div>
        }
      >
        <Blog />
      </Suspense>
    </main>
  );
}
