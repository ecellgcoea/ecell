import { Suspense } from "react";
import Link from "next/link";
import BlogNavbar from "@/components/section/BlogNavbar";

export default function whyFreeGiftsMakeYouWantToGiveBack() {
  const article = (
    <div className="py-0.5 font-inter bg-neutral-950 min-h-screen selection:bg-gray-500/20 selection:text-blue-600/8">
      <BlogNavbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-4">
          <p className="text-neutral-400/98">Thursday, October 9th 2026</p>
        </div>
        <h1 className="text-4xl font-semibold mb-4 text-neutral-100 text-shadow-lg tracking-tight text-balance">
          Why Free Gifts Make You Want to Give Back :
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
            "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/blogs/why-free-gifts-make-you-want-to-give-back.jpeg"
          }
          alt="Why Free Gifts Make You Want to Give Back"
          className="w-full h-auto mb-6 scale-100"
        />

        <div className="text-pretty *:text-shadow-lg *:tracking-normal">
          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Have you ever taken a free sample and felt a small pull to buy
            something? That is reciprocity at work.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Reciprocity is the urge to return a favour when someone has done
            something for you. When a brand gives you value first you naturally
            feel a sense of obligation to give something back. Sometimes that
            means a purchase. Sometimes it means loyalty.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            Take Costco. Walk through any store and you will find staff offering
            free food samples. You try a bite and suddenly walking past the
            product feels a little awkward. Many shoppers end up putting it in the
            trolley.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            HubSpot does the same thing online. It offers free tools and learning
            resources before asking you for anything. After benefiting from that
            help you are far more likely to consider its paid products.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            The lesson is simple. Give first and the rest tends to follow.
          </p>

          <p className="sm:text-[20px]/7 text-[18px]/7 text-neutral-300/98 mb-6">
            So next time a brand offers you something free ask yourself: am I
            choosing this product or returning a favour?
          </p>
        </div>

        <div className="mb-4">
          <h1 className="text-2xl font-semibold mb-2 text-neutral-200 tracking-tight text-balance">
            References:
          </h1>
          <ul className="mt-8 space-y-3 text-lg text-blue-500">
            <li>
              <a
                href="https://www.jstor.org/stable/2092623"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Gouldner, A. W. (1960). The norm of reciprocity: A preliminary
                statement. American Sociological Review, 25(2), 161-178.
              </a>
            </li>
            <li>
              <a
                href="https://www.sciencedirect.com/science/article/abs/pii/002210317190050X"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Regan, D. T. (1971). Effects of a favor and liking on
                compliance. Journal of Experimental Social Psychology, 7(6),
                627-639.
              </a>
            </li>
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
                href="https://www.wiley.com/en-us/Inbound+Marketing%2C+Revised+and+Updated%3A+Attract%2C+Convert%2C+and+Engage+Customers+Online-p-9781118933908"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                Halligan, B., &amp; Shah, D. (2014). Inbound Marketing, Revised
                and Updated. Wiley.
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
