import { Suspense } from "react";
import Link from "next/link";
import BlogNavbar from "@/components/section/BlogNavbar";

export default function wouldYouBuyItIfNobodyElseDid() {
  const article = (
    <div className="py-0.5 font-inter bg-neutral-950 min-h-screen selection:bg-gray-500/20 selection:text-blue-600/8">
      <BlogNavbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-4">
          <p className="text-neutral-400/98">Monday, October 5th 2026</p>
        </div>
        <h1 className="text-4xl font-semibold mb-4 text-neutral-100 text-shadow-lg tracking-tight text-balance">
          Would You Buy It If Nobody Else Did?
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
            "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/blogs/would-you-buy-it-if-nobody-else-did.jpeg"
          }
          alt="Would You Buy It If Nobody Else Did?"
          className="w-full h-auto mb-6 scale-100"
        />

        <div className="text-pretty *:text-shadow-lg *:tracking-normal">
          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Imagine this. You walk into a restaurant and it is almost empty. Next
            door there is a queue outside. Which one would you choose?
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            You would probably lean towards the busy one. But why?
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            This is social proof at work.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            When we are uncertain our brains often look at other people for clues
            about what is trustworthy or worth choosing. If hundreds of people
            have bought a product or thousands have given it positive reviews we
            naturally feel more confident about making the same choice. Research
            on social influence supports this role of other people&apos;s behaviour
            in consumer decisions.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Think about Amazon. A product with thousands of positive ratings can
            feel safer to buy. Tripadvisor uses customer reviews to help
            travellers make booking decisions. Nike uses athletes and celebrities
            to influence how consumers perceive its products. Even Netflix uses
            the behaviour and preferences of other users with similar tastes to
            personalise recommendations.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            The psychology is powerful because social proof reduces uncertainty.
            Instead of asking &quot;Is this good?&quot; your brain starts thinking
            &quot;If so many people trust it then it must be worth considering.&quot;
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            So next time you see &quot;10,000 people have already bought this&quot;
            ask yourself:
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Would I still choose it if nobody else had?
          </p>
        </div>

        <div className="mb-4">
          <h1 className="text-2xl font-semibold mb-2 text-neutral-200 tracking-tight text-balance">
            References:
          </h1>
          <ul className="mt-8 space-y-3 text-lg text-blue-500">
            <li>
              <a
                href="https://www.harpercollins.com/products/influence-new-and-expanded-randolph-b-cialdini"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Cialdini, R. B. (2021). Influence, New and Expanded: The
                Psychology of Persuasion. Harper Business.
              </a>
            </li>
            <li>
              <a
                href="https://psycnet.apa.org/doiLanding?doi=10.1037%2F0033-2909.119.3.592"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Cialdini, R. B., &amp; Goldstein, N. J. (2004). Social influence:
                Compliance and conformity. Annual Review of Psychology, 55,
                591-621.
              </a>
            </li>
            <li>
              <a
                href="https://academic.oup.com/qje/article-abstract/107/3/797/1876985?redirectedFrom=fulltext"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Banerjee, A. V. (1992). A simple model of herd behavior. The
                Quarterly Journal of Economics, 107(3), 797-817.
              </a>
            </li>
            <li>
              <a
                href="https://science.sciencemag.org/content/311/5762/854"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Salganik, M. J., Dodds, P. S., &amp; Watts, D. J. (2006).
                Experimental study of inequality and unpredictability in an
                artificial cultural market. Science, 311(5762), 854-856.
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
