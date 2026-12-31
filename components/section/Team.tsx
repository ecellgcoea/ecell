"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";

type TeamMember = {
  image: string;
  name: string;
  role: string;
};

const teamMembers: TeamMember[] = [
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/20250323_205135%20-%20Aashutosh%20Timane.jpg",
    name: "Aashutosh Timane",
    role: "President, E-Cell GCOEA",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/InShot_20260815_104138662%20-%20Riddhi%20Dongre.png",
    name: "Riddhi Dongre",
    role: "Vice President, E-Cell GCOEA",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/IMG-20251218-WA0045%20-%20Saee%20Adulkar.jpg",
    name: "Saee Adulkar",
    role: "Coordinator, E-Sammelan",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/IMG_20251219_105319%20-%20Rohan%20Kute.jpg",
    name: "Rohan Kute",
    role: "Coordinator, E-Sammelan",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/IMG_8624%20-%20Akshaywardhan%20Wankhade.jpeg",
    name: "Akshaywardhan Wankhade",
    role: "NEC Lead",
  },
];

export default function Team() {
  const [expandedMember, setExpandedMember] = useState<TeamMember | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (expandedMember && !dialog.open) {
      dialog.showModal();
    } else if (!expandedMember && dialog.open) {
      dialog.close();
    }
  }, [expandedMember]);

  return (
    <div className="bg-[#0A0A0A] py-8 sm:py-12">
      <section id="team" className="bg-bg px-3 py-12 text-fg sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-259 gap-10 md:grid-cols-[0.75fr_1.25fr] md:items-start md:gap-16">
          <Reveal>
            <header className="flex flex-col items-start">
              <h2 className="text-3xl leading-[1.1] tracking-tight sm:text-4xl">
                Meet the Team
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted">
                The people building experiences and opportunities with E-Cell GCOEA.
              </p>
              <Link
                href="/team"
                className="mt-7 flex h-[40px] items-center justify-center rounded-[13px] bg-primary px-6 text-[15px] font-medium tracking-[-0.01em] text-fg shadow-[inset_0_1px_rgba(255,255,255,0.07),inset_0_0_0_1px_rgba(255,255,255,0.04)] sm:h-[48px]"
              >
                Meet the team
              </Link>
            </header>
          </Reveal>

          <div className="flex flex-col border-b border-fg/20">
            {teamMembers.map((member, index) => (
              <Reveal key={member.name} delay={0.06 * index}>
                <article className="flex min-h-[78px] items-center gap-4 border-t border-fg/20 px-1 py-4 sm:min-h-[88px]">
                  <button
                    type="button"
                    onClick={() => setExpandedMember(member)}
                    aria-label={`Expand ${member.name}'s photo`}
                    className="shrink-0 cursor-zoom-in rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      width={56}
                      height={56}
                      className="size-12 rounded-[6px] bg-fg object-cover object-center sm:size-14"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15px] leading-5 font-medium sm:text-[17px]">
                      {member.name}
                    </h3>
                    <p className="mt-1 truncate text-[13px] leading-4 text-muted sm:text-[15px]">
                      {member.role}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <dialog
          ref={dialogRef}
          onClose={() => setExpandedMember(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setExpandedMember(null);
            }
          }}
          aria-label={expandedMember?.name}
          className="m-auto max-h-[90vh] max-w-[90vw] overflow-visible bg-transparent p-0 text-fg backdrop:bg-black/85"
        >
          {expandedMember && (
            <div className="relative">
              <button
                type="button"
                autoFocus
                onClick={() => setExpandedMember(null)}
                aria-label="Close expanded photo"
                className="absolute -right-3 -top-3 z-10 flex size-10 items-center justify-center rounded-full bg-bg text-2xl text-fg"
              >
                &times;
              </button>
              <img
                src={expandedMember.image}
                alt={expandedMember.name}
                className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
              />
            </div>
          )}
        </dialog>
      </section>
    </div>
  );
}
