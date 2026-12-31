"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftIcon,
  EnvelopeSimpleIcon,
  LinkedinLogoIcon,
  MagnifyingGlassIcon,
  UsersThreeIcon,
  XLogoIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import teamMembers from "./team.json";

function normalizeSocialUrl(value: string) {
  const url = value.trim();

  if (!url) {
    return null;
  }

  return /^(https?:\/\/|mailto:)/i.test(url) ? url : `https://${url}`;
}

export default function TeamPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredMembers = teamMembers.filter((member) =>
    member.Name.trim().toLowerCase().includes(normalizedQuery),
  );

  return (
    <main className="min-h-screen bg-bg px-4 pb-16 font-display text-fg sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-7xl pt-6">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-bg/25 px-4 py-2 text-sm font-medium text-fg backdrop-blur-xl transition-colors hover:border-white/30 hover:bg-surface focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeftIcon size={18} aria-hidden="true" />
          Back to home
        </Link>

        <header className="mx-auto mb-10 max-w-4xl pt-10 text-center sm:mb-14 sm:pt-14">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-muted sm:text-sm">
            <UsersThreeIcon size={20} aria-hidden="true" />
            E-CELL GCOEA · TEAM DIRECTORY
          </p>
          <h1 className="mt-5 text-[36px] leading-[1.02] font-medium tracking-[-0.035em] sm:mt-6 sm:text-[56px] lg:text-[64px]">
            Meet the Team Behind{" "}
            <span className="text-primary">E-Cell GCOEA</span>
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base">
            The student leaders and members building entrepreneurial ideas,
            experiences, and opportunities at Government College of Engineering,
            Amravati.
          </p>
          <div className="relative mx-auto mt-6 max-w-md">
            <label htmlFor="team-search" className="sr-only">
              Search team members by name
            </label>
            <MagnifyingGlassIcon
              size={20}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
            />
            <input
              id="team-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search people by name"
              className="h-11 w-full rounded-xl border border-line bg-surface pr-4 pl-11 text-sm text-fg outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </header>

        {filteredMembers.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {filteredMembers.map((member) => {
              const name = member.Name.trim();
              const role = member.Label.trim().replace(/\s*\|\s*/g, " · ");
              const socials = [
                { label: "X", href: member.Twitter, Icon: XLogoIcon },
                {
                  label: "Email",
                  href: member.Email ? `mailto:${member.Email.trim()}` : "",
                  Icon: EnvelopeSimpleIcon,
                },
                {
                  label: "LinkedIn",
                  href: member.Linkedin,
                  Icon: LinkedinLogoIcon,
                },
              ];

              return (
                <article
                  key={name}
                  className="grid min-h-44 grid-cols-[minmax(0,1fr)_minmax(5.5rem,7.5rem)] items-center gap-3 rounded-xl border border-line bg-surface p-3 sm:gap-4 sm:rounded-2xl sm:p-4"
                >
                  <div className="min-w-0">
                    <h2 className="text-sm leading-snug font-medium sm:text-base">
                      {name}
                    </h2>
                    <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                      {role}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                      {socials.map(({ label, href, Icon }) => {
                        const url = normalizeSocialUrl(href);
                        const isEmail = url?.startsWith("mailto:") ?? false;
                        const className =
                          "inline-flex size-8 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:bg-bg hover:text-primary focus-visible:ring-2 focus-visible:ring-primary sm:size-9";
                        const icon = <Icon size={18} aria-hidden="true" />;

                        return url ? (
                          <a
                            key={label}
                            href={url}
                            target={isEmail ? undefined : "_blank"}
                            rel={isEmail ? undefined : "noopener noreferrer"}
                            aria-label={
                              isEmail ? `Email ${name}` : `${name} on ${label}`
                            }
                            className={className}
                          >
                            {icon}
                          </a>
                        ) : (
                          <button
                            key={label}
                            type="button"
                            aria-label={`No ${label} link for ${name}`}
                            title={`No ${label} link provided`}
                            className={className}
                          >
                            {icon}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white/5">
                    <Image
                      src={member.Image}
                      alt={name}
                      fill
                      sizes="(min-width: 1024px) 120px, (min-width: 640px) 120px, 30vw"
                      className="object-cover object-center"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p role="status" className="py-12 text-center text-sm text-muted">
            No team members found for &quot;{searchQuery.trim()}&quot;.
          </p>
        )}
      </div>
    </main>
  );
}