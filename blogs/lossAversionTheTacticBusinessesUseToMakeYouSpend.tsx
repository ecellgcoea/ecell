import { Suspense } from "react";
import Link from "next/link";
import BlogNavbar from "@/components/section/BlogNavbar";

export default function lossAversionTheTacticBusinessesUseToMakeYouSpend() {
  const article = (
    <div className="py-0.5 font-inter bg-neutral-950 min-h-screen selection:bg-gray-500/20 selection:text-blue-600/8">
      <BlogNavbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-4">
          <p className="text-neutral-400/98">Sunday, October 11th 2026</p>
        </div>
        <h1 className="text-4xl font-semibold mb-4 text-neutral-100 text-shadow-lg tracking-tight text-balance">
          Loss Aversion: The Tactic Businesses Use to Make You Spend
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
            "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/blogs/loss-aversion-bussiness-tactics-to-make-you-spend.jpeg"
          }
          alt="Loss Aversion"
          className="w-full h-auto mb-6 scale-100"
        />

        <div className="text-pretty *:text-shadow-lg *:tracking-normal">
          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            You check your bank app and see ₹500 missing. Your stomach drops. Now
            imagine finding ₹500 you&apos;d forgotten about. Nice, but it barely
            feels like anything next to that gut punch of loss. Same amount,
            totally different feeling. Turns out your brain is just wired this way.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            This is called loss aversion. Losing something hurts almost twice as
            much as gaining the same thing feels good. And businesses know it
            very well.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Ever noticed Domino&apos;s or BigBasket giving you free points or a
            discount? Sounds great, but there&apos;s a catch: those points expire
            within a time limit. Now the points feel like something you already
            own, and not using them feels like losing money. So you place an order
            you weren&apos;t even planning, just to avoid &quot;wasting&quot; them.
            The business gets a sale, you feel like you got a deal.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Duolingo does the same thing. The owl doesn&apos;t threaten you, it
            just reminds you you&apos;re about to lose a streak you built.
            Suddenly you&apos;re doing a lesson at midnight for an app you don&apos;t
            even pay for. Gym memberships work similarly: people keep paying every
            month because cancelling feels like admitting the money already spent
            was wasted, even though continuing to pay wastes more.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            The result? It&apos;s a simple tactic that makes users feel they&apos;re
            missing out on a great deal, and that pushes them to buy more. More
            orders, more revenue, with no extra advertising needed.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            So next time something says &quot;hurry, your points are expiring&quot; or
            &quot;don&apos;t lose your streak,&quot; ask yourself honestly: do you
            actually want it, or are you just scared of losing it?
          </p>
        </div>

        <div className="mb-4">
          <h1 className="text-2xl font-semibold mb-2 text-neutral-200 tracking-tight text-balance">
            Sources:
          </h1>
          <ul className="mt-8 space-y-3 text-lg text-blue-500">
            <li>
              <a
                href="https://www.investopedia.com/terms/l/loss-aversion.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Investopedia, Loss Aversion
              </a>
            </li>
            <li>
              <a
                href="https://www.verywellmind.com/loss-aversion-2795055"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Verywell Mind, What Is Loss Aversion?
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
