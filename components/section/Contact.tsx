"use client";

import {
  ArrowRightIcon,
  EnvelopeSimpleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  UsersThreeIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";
import Reveal from "@/components/ui/Reveal";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/ecellgcoea/",
    icon: InstagramLogoIcon,
  },
  {
    name: "LinkedIn",
    href: "https://in.linkedin.com/company/e-cell-gcoea",
    icon: LinkedinLogoIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/ecellgcoea/",
    icon: FacebookLogoIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@e-cellgcoea",
    icon: YoutubeLogoIcon,
  },
];

export default function Contact() {
  return (
    <div
      id="contact"
      className="flex min-h-screen flex-col justify-center bg-bg px-3 py-12 text-fg sm:px-6 sm:py-16"
    >
      <div className="mx-auto w-full max-w-259">
        <Reveal>
          <header className="mb-10 max-w-3xl md:mb-12">
            <h1 className="text-3xl leading-[1.1] font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Let’s Build Something Extraordinary Together
            </h1>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted">
              Have a startup idea, want to collaborate as a sponsor, or looking
              to join our next flagship event? Reach out to our team and let’s
              turn bold ideas into real-world ventures.
            </p>
          </header>
        </Reveal>

        <div className="grid items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3">
          <Reveal>
            <article className="flex h-full min-h-[280px] flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <UsersThreeIcon size={24} className="text-fg sm:size-7" />
              <h2 className="mt-4 text-xl font-medium text-fg">
                <a
                  href={socials[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  Connect with us <ArrowRightIcon size={18} aria-hidden="true" />
                </a>
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Follow E-Cell GCOEA and keep up with our community and events.
              </p>
              <div className="mt-4 flex gap-4">
                {socials.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="text-muted transition-colors hover:text-fg"
                  >
                    <Icon size={22} />
                  </a>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="flex h-full min-h-[280px] flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <EnvelopeSimpleIcon size={24} className="text-fg sm:size-7" />
              <h2 className="mt-4 text-xl font-medium text-fg">
                <a
                  href="mailto:ecell@gcoea.ac.in"
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  Email us <ArrowRightIcon size={18} aria-hidden="true" />
                </a>
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Have an idea or question? Send our team a message.
              </p>
              <a
                href="mailto:ecell@gcoea.ac.in"
                className="mt-4 break-words text-muted transition-colors hover:text-fg"
              >
                ecell@gcoea.ac.in
              </a>
            </article>
          </Reveal>

          <Reveal delay={0.16}>
            <article className="flex h-full min-h-[280px] flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <MapPinIcon size={24} className="text-fg sm:size-7" />
              <h2 className="mt-4 text-xl font-medium text-fg">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Government+College+of+Engineering+Amravati"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  Find us <ArrowRightIcon size={18} aria-hidden="true" />
                </a>
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Visit Government College of Engineering, Amravati.
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Government+College+of+Engineering+Amravati"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 text-muted transition-colors hover:text-fg"
              >
                View on Maps
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
