import { Suspense } from "react";
import Link from "next/link";
import BlogNavbar from "@/components/section/BlogNavbar";

export default function apesAtTheGatesAnEntrepreneurialAndPsychologicalAnalysisOfTheGameStopShortSqueeze() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-neutral-950 px-4 py-8 text-neutral-300">
          Loading article...
        </div>
      }
    >
      <div className="py-0.5 font-inter bg-neutral-950 min-h-screen selection:bg-gray-500/20 selection:text-blue-600/8">
        <BlogNavbar />
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-4">
            <p className="text-neutral-400/98">Wednesday, October 14th 2026</p>
          </div>
          <h1 className="text-4xl font-semibold mb-4 text-neutral-100 text-shadow-lg tracking-tight text-balance">
            Apes at the Gates: An Entrepreneurial and Psychological Analysis of the
            GameStop Short Squeeze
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
              "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/blogs/apex-at-the-gates.jpeg"
            }
            alt="Apes at the Gates"
            className="w-full h-auto mb-6 scale-100"
          />

          <div className="text-pretty *:text-shadow-lg *:tracking-normal">
            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              What happens when a few whispers in a corner of the internet swell
              into a roar loud enough to rattle Wall Street? In January 2021 the
              whole world watched it happen.
            </p>

            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              GameStop was a ship slowly taking on water and plenty of professional
              investors were betting it would sink. That bet is called short selling
              and it is simpler than it sounds. A short seller borrows shares he does
              not own and sells them at today&apos;s price. If the price drops he buys
              them back cheaper, hands them to the lender and pockets the difference.
              The catch is that a share can only fall to zero but can climb without
              limit so the short seller is like a man walking a tightrope with no net
              on one side. If the price climbs he still has to buy the shares back,
              whatever it costs.
            </p>

            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              Then came a guy on Reddit. Roaring Kitty had been posting about
              GameStop on WallStreetBets since 2019, holding a position of around
              $53,000. People laughed at him. One told him to sell. He kept posting,
              a lone lighthouse on a dark and mocking shore.
            </p>

            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              This is the part people often skip over. Disagreeing with a crowd feels
              awful and most people quietly let go of a belief when nobody around
              them shares it. So when someone clings to theirs through the mockery,
              others notice. Founders know this well. The doubters speak first and
              belief only begins to spread once people see someone who won&apos;t back
              down.
            </p>

            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              After that the crowd took over. Each new post made the next person a
              bit braver, because human beings treat other people&apos;s choices as
              proof that something must be smart. It also stopped being just about
              money. The forum found a rallying cry, &quot;Apes together strong&quot;,
              and suddenly a scattering of ordinary people became a tribe with an
              opponent in the professionals who had spent years dismissing them.
              News coverage piled on like wind on a spreading fire. The SEC later
              pointed to wild price swings, heavy trading, high short interest,
              constant Reddit mentions and heavy media attention, each one feeding
              the others.
            </p>

            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              Social media had turned an investment thesis into a shared identity and
              from there the mechanics did the rest. As the price rose, short sellers
              were forced to buy shares to close their positions. Their buying pushed
              the price up again, which squeezed the next short seller and the next
              like dominoes toppling in a line. That chain reaction is the squeeze.
              On 28 January 2021 GameStop hit $483 in a single day.
            </p>

            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              By then both sides were running on feeling. Short sellers were gripped
              by fear of their losses and buyers by the fear of missing the ride.
              Nobody was doing much slow thinking.
            </p>

            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              The most striking detail comes from San Antonio. A ten year old had $60
              of gifted shares that grew to $3,200 and his mother let him decide what
              to do. He sold. Plenty of grown investors would have held on,
              convinced the sky was the limit because watching a winner run away can
              hurt more than taking a loss.
            </p>

            <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
              The company itself hadn&apos;t changed much. The crowd around it had and
              the story was now being driven by people watching other people. That is
              powerful but excitement is not evidence and a bubble can vanish as fast
              as it appeared. When a wave of shared belief starts to sweep a person
              along, the question worth asking is whether the facts or only the mood
              are leading the way.
            </p>
          </div>

          <div className="mb-4">
            <h1 className="text-2xl font-semibold mb-2 text-neutral-200 tracking-tight text-balance">
              Sources:
            </h1>
            <ul className="mt-8 space-y-3 text-lg text-blue-500">
              <li>
                <a
                  href="https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-200 transition-colors"
                >
                  SEC Staff Report: Equity Options Market Structure Conditions in
                  Early 2021
                </a>
              </li>
              <li>
                <a
                  href="https://www.nytimes.com/2021/01/29/technology/gamestop-stock.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-200 transition-colors"
                >
                  The New York Times — How GameStop Became a Wall Street Puzzle
                </a>
              </li>
              <li>
                <a
                  href="https://www.washingtonpost.com/lifestyle/2021/01/30/gamestop-kwanzaa-kid-stock/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-200 transition-colors"
                >
                  The Washington Post — The GameStop stock and the kid who made a
                  fortune
                </a>
              </li>
              <li>
                <a
                  href="https://www.forbes.com/sites/simonmoore/2021/01/25/after-sky-rocketing-gamestops-short-squeeze-saga-continues-but-its-less-unusual-than-you-might-think/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-200 transition-colors"
                >
                  Forbes — After Sky-Rocketing GameStop&apos;s Short Squeeze Saga
                  Continues
                </a>
              </li>
              <li>
                <a
                  href="https://www.forbes.com/sites/antoinegara/2021/01/31/how-robinhood-and-an-army-of-reddit-traders-exposed-the-riskiest-market-in-a-century/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-200 transition-colors"
                >
                  Forbes — How Robinhood and an Army of Reddit Traders Exposed the
                  Riskiest Market in a Century
                </a>
              </li>
              <li>
                <a
                  href="https://www.forbes.com/sites/rmiller/2021/02/19/wait-what-the-gamestop-brouhaha/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-200 transition-colors"
                >
                  Forbes — Wait, What? The GameStop Brouhaha
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Suspense>
  );
}
