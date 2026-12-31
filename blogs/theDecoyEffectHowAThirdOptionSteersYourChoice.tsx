import { Suspense } from "react";
import Link from "next/link";
import BlogNavbar from "@/components/section/BlogNavbar";

export default function theDecoyEffectHowAThirdOptionSteersYourChoice() {
  const article = (
    <div className="py-0.5 font-inter bg-neutral-950 min-h-screen selection:bg-gray-500/20 selection:text-blue-600/8">
      <BlogNavbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-4">
          <p className="text-neutral-400/98">Friday, October 2nd 2026</p>
        </div>
        <h1 className="text-4xl font-semibold mb-4 text-neutral-100 text-shadow-lg tracking-tight text-balance">
          The Decoy Effect: How a Third Option Steers Your Choice
        </h1>
        <div className="flex justify-between items-center mb-2">
          <p className="text-[18px]/7 text-neutral-300/98">
            by{" "}
            <span className="text-blue-500">
              <Link href="https://ecell.gcoea.ac.in">E-Cell GCOEA</Link>
            </span>
          </p>
        </div>

        <hr className="border-neutral-100 mb-8" />

        <img
          src={
            "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/blogs/the-decoy-that-was-never-meant-to-sell.jpeg"
          }
          alt="The Decoy Effect"
          className="w-full h-auto mb-6 scale-100"
        />

        <div className="text-pretty *:text-shadow-lg *:tracking-normal">
          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Why does cinema popcorn always feel like a trap? You walk in for a
            snack and walk out having spent double.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Picture this. You only want a small popcorn at ₹140. Then you spot
            the menu. Medium costs ₹300. Large costs ₹350. You freeze. Why pay
            ₹300 for a medium when fifty rupees more gets you the large? Your
            budget plan melts away.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Here is the twist. The medium was never meant to sell. It is the
            decoy. Its only job is to make the large look like a bargain.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Food delivery apps do it too. A single burger costs ₹180. A burger
            with fries costs ₹320. A burger with fries and a drink costs ₹350.
            The middle combo is the decoy. For just ₹30 more the full meal feels
            like free value, so most people tap the biggest combo without a
            second thought.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Our brains judge value by comparison rather than in isolation so we
            pick the obvious winner without noticing the nudge. Psychologists call
            this the asymmetric dominance effect.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Businesses use this in OTT subscriptions and mobile recharge plans
            too. A pricey middle plan makes the top plan feel like better value.
            Being aware of it helps you spend wisely.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            So next time you see three choices pause and ask yourself. Which one
            is the decoy and who is it really helping?
          </p>
        </div>

        <div className="mb-4">
          <h1 className="text-2xl font-semibold mb-2 text-neutral-200 tracking-tight text-balance">
            References:
          </h1>
          <ul className="mt-8 space-y-3 text-lg text-blue-500">
            <li>
              <a
                href="https://academic.oup.com/jcr/article/9/3/348/1796759?login=false"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Huber, J., Payne, J. W., and Puto, C. (1982). "Adding
                Asymmetrically Dominated Alternatives: Violations of Regularity and
                the Similarity Hypothesis." Journal of Consumer Research.
              </a>
            </li>
            <li>
              <a
                href="https://www.goodreads.com/book/show/166824.Predictably_Irrational"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Ariely, D. (2008). Predictably Irrational.
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-neutral-950 px-4 py-8 text-neutral-300">
          Loading article...
        </div>
      }
    >
      {article}
    </Suspense>
  );
}
