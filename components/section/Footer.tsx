"use client"

import Link from "next/link";
import { ArrowRightIcon, HeartIcon } from "@phosphor-icons/react";
import Reveal from "@/components/ui/Reveal";

const footerLinks = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Events", href: "/#events" },
  { label: "Blogs", href: "/blogs" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/#contact" },
  { label: "FAQ", href: "/#faq" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#060707] px-3 pt-16 text-fg sm:px-6 sm:pt-20">
      <div className="mx-auto w-full max-w-[88rem]">
        <Reveal>
          <header className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl leading-[1.05] font-normal tracking-tight sm:text-[56px]">
              Stay connected with
              <br />
              E-Cell GCOEA.
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-[#b8c6df]">
              Have an idea, want to collaborate, or curious about
              entrepreneurship? Reach out to the E-Cell GCOEA team.
            </p>
            <div className="mt-6 flex justify-center">
              <a
                href="mailto:ecell@gcoea.ac.in"
                className="flex items-center gap-2 py-0 px-[24px]
       rounded-[13px] bg-primary h-[40px] sm:h-[48px]
       text-[15px] font-medium tracking-[-0.01em] text-fg no-underline
       shadow-[inset_0_1px_rgba(255,255,255,0.07),inset_0_0_0_1px_rgba(255,255,255,0.04)]"
              >
                Have an idea? Email us{" "}
                <ArrowRightIcon size={16} aria-hidden="true" />
              </a>
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.1}>
          <nav
            aria-label="Footer navigation"
            className="mt-12  py-4"
          >
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {footerLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-[#b8c6df] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        

        <Reveal delay={0.16}>
          <p className="pt-4 text-center text-xs text-[#8798b8]">
            Designed with{" "}
            <HeartIcon
              size={16}
              weight="fill"
              className=" inline-block text-[#ef6673]"
              aria-hidden="true"
            />
            <span className="sr-only">love</span>
            {" by "}
            <Link
              href="https://linkedin.com/in/piyushbelwe"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-white"
            >
              Piyush Belwe
            </Link>
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div
          aria-hidden="true"
          className="mt-24 h-[0.7em] overflow-hidden text-center font-display text-[clamp(3rem,18vw,14rem)] leading-[0.8] font-semibold tracking-[-0.06em] text-accent/40"
        >
          <span className="block translate-y-[0.12em] whitespace-nowrap">
            ecellgcoea
          </span>
        </div>
      </Reveal>
    </footer>
  );
}