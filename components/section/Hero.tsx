"use client";

import Navbar from "@/components/ui/Navbar";
import Link from "next/link";
import LightRays from "@/components/LightRays";
import { useEffect, useRef, useState } from "react";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";
import Reveal from "@/components/ui/Reveal";

const LinkedinLink = "https://in.linkedin.com/company/e-cell-gcoea";

const YoutubeLink = "https://www.youtube.com/@e-cellgcoea";

const InstagramLink = "https://www.instagram.com/ecellgcoea/";

const FacebookLink = "https://www.facebook.com/ecellgcoea/";

export function AnnouncementBadge() {
  return (
    <Link
      href="/#about"
      className="mt-[24px] font-display group inline-flex w-fit items-center gap-3 whitespace-nowrap rounded-full border border-blue-400/20 bg-linear-to-r from-blue-500/0 via-blue-600/10 to-blue-600/25 py-[3px] pl-1.5 pr-3 text-[14px] sm:text-[16px] font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/50 mb-[24px]"
    >
      <span className="rounded-full bg-blue-600 px-3 py-0.5 text-white">
        E-CELL
      </span>
      GCOEA's launchpad for student founders
    </Link>
  );
}

export function ImageCard() {
  const [expanded, setExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageUrl =
    "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/esammelan26.webp";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (expanded && !dialog.open) {
      dialog.showModal();
    } else if (!expanded && dialog.open) {
      dialog.close();
    }
  }, [expanded]);

  return (
    <div className="relative z-10 mt-[52px] overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(true)}
        aria-label="Expand hero photo"
        className="mx-4 block cursor-zoom-in rounded-2xl bg-linear-to-b from-primary to-ring p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <img
          src={imageUrl}
          alt="Entrepreneurship Cell event"
          className="rounded-xl h-full w-full object-cover sm:aspect-video"
        />
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setExpanded(false);
          }
        }}
        aria-label="Expanded hero photo"
        className="m-auto max-h-[90vh] max-w-[90vw] overflow-visible bg-transparent p-0 text-fg backdrop:bg-black/85"
      >
        {expanded && (
          <div className="relative">
            <button
              type="button"
              autoFocus
              onClick={() => setExpanded(false)}
              aria-label="Close expanded photo"
              className="absolute -right-3 -top-3 z-10 flex size-10 items-center justify-center rounded-full bg-bg text-2xl text-fg"
            >
              &times;
            </button>
            <img
              src={imageUrl}
              alt="Entrepreneurship Cell event"
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
            />
          </div>
        )}
      </dialog>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="min-h-screen relative bg-bg">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <LightRays
          raysOrigin="top-center"
          raysColor="#60a5fa"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={1.2}
          glow={0.6}
          haze={0.25}
          followMouse
          mouseInfluence={0}
          rayDensity={1}
          tilt={0}
          raySharpness={0.3}
          atmosphere={1}
          intensity={1}
          fadeDistance={0.55}
          saturation={1}
          noiseAmount={0}
          distortion={0}
          pulsating={false}
          cursorShadow
          clickPulse
          intro
          lightMode={false}
          style={undefined}
        />
      </div>
      <div className="absolute top-[12px] z-20 w-full">
        <Reveal delay={0.1}>
          <Navbar />
        </Reveal>
      </div>
      <div className="pt-4 relative z-10">
        <div className="font-display text-fg pt-18 flex flex-col justify-center items-center  px-[12px]">
          <Reveal delay={0.2}>
            <AnnouncementBadge />
          </Reveal>
          <Reveal delay={0.3}>
            <div className="text-center mt-2 sm:mt-3 text-[36px] sm:text-[56px] lg:text-[72px] font-medium tracking-[-0.035em] text-text-primary leading-[1.02]">
              <h1>
                The Entrepreneurship Cell <br />{" "}
                <span className="text-primary">GCOEA</span>
              </h1>
            </div>
          </Reveal>
          <Reveal delay={0.42}>
            <div>
              <p className="text-center mt-2 sm:mt-3 text-[14px] sm:text-[16px] text-fg max-w-md leading-relaxed">
                A vibrant student-driven space where ideas spark and ambition
                takes flight through engaging events, hands-on activities, and
                collaborative experiences.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.52}>
            <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              href="/team"
              className="gap-2 py-0 px-[24px]
       rounded-[13px] bg-primary h-[40px] sm:h-[48px]
       text-[15px] font-medium tracking-[-0.01em] text-fg no-underline
       shadow-[inset_0_1px_rgba(255,255,255,0.07),inset_0_0_0_1px_rgba(255,255,255,0.04)]
       flex items-center"
            >
              Meet our team
            </Link>
            <Link
              href="/#contact"
              className="gap-2 py-0 px-[24px]
       rounded-[13px] bg-fg h-[40px] sm:h-[48px]
       text-[15px] font-medium tracking-[-0.01em] text-surface no-underline
       shadow-[inset_0_1px_rgba(255,255,255,0.07),inset_0_0_0_1px_rgba(255,255,255,0.04)]
       flex items-center"
            >
              Get in touch
            </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.58}>
      <div className="mt-12 font-display">
        <ul className="flex flex-wrap flex-row justify-center items-center gap-4 sm:gap-8 text-[20px]">
          <li className="text-white">
            <a
              href={FacebookLink}
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-1 items-center justify-center"
            >
              <FacebookLogoIcon size={24} />
              Facebook
            </a>
          </li>
          <li className="text-fg">
            <a
              href={YoutubeLink}
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-1 items-center justify-center"
            >
              <YoutubeLogoIcon size={24} />
              Youtube
            </a>
          </li>
          <li className="text-fg">
            <a
              href={InstagramLink}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-1 items-center justify-center"
            >
              <InstagramLogoIcon size={24} />
              Instagram
            </a>
          </li>
          <li className="text-fg">
            <a
              href={LinkedinLink}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-1 items-center justify-center"
            >
              <LinkedinLogoIcon size={24} />
              Linkedin
            </a>
          </li>
        </ul>
      </div>
      </Reveal>
      <Reveal delay={0.3} animateOnLoad>
        <ImageCard />
      </Reveal>
    </div>
  );
}
