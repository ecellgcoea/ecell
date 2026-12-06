"use client";

import {
  EnvelopeSimpleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  UsersThreeIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";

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

const cardClassName =
  "flex min-h-52 flex-col items-start rounded-2xl border border-line  bg-neutral-900 p-5 sm:p-6";
const iconClassName = "mb-5 text-muted";
const cardHeadingClassName = "text-2xl font-medium tracking-tight ";
const linkClassName =
  "text-fg underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export default function Contact() {
  return (
    <section id="contact" className="bg-bg px-3 py-10 text-fg sm:px-6">
      <div className="mx-auto max-w-259">
        <header className="mb-8 flex flex-col items-start gap-5 md:mb-12">
          <h2 className="max-w-sm text-3xl leading-[1.1] tracking-tight md:text-4xl">
            Contact Us
          </h2>
          <p className="max-w-xl text-md leading-relaxed text-muted">
            Have a question or want to connect? Reach out through any of our
            channels below.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <article className={cardClassName}>
            <UsersThreeIcon className={iconClassName} size={24} />
            <h3 className={cardHeadingClassName}>Socials</h3>
            <p className="mt-1 leading-relaxed text-muted">
              Follow E-Cell GCOEA for updates, events, and stories.
            </p>
            <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-3 pt-5">
              {socials.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`E-Cell GCOEA on ${name}`}
                    className={`${linkClassName} inline-flex items-center gap-1.5 text-sm`}
                  >
                    <Icon size={20} aria-hidden="true" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </article>

          <article className={cardClassName}>
            <MapPinIcon className={iconClassName} size={24} />
            <h3 className={cardHeadingClassName}>Find Us</h3>
            <p className="mt-1 leading-relaxed text-muted">
              Government College of Engineering, Amravati, Maharashtra.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Government+College+of+Engineering+Amravati"
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClassName} mt-auto pt-5`}
            >
              Open in Maps
            </a>
          </article>

          <article className={cardClassName}>
            <EnvelopeSimpleIcon className={iconClassName} size={24} />
            <h3 className={cardHeadingClassName}>Email</h3>
            <p className="mt-1 leading-relaxed text-muted">
              Send us your questions and ideas. We’d love to hear from you.
            </p>
            <a
              href="mailto:ecell@gcoea.ac.in"
              className={`${linkClassName} mt-auto break-all pt-5`}
            >
              ecell@gcoea.ac.in
            </a>
          </article>

          <article className={cardClassName}>
            <UsersThreeIcon className={iconClassName} size={24} />
            <h3 className={cardHeadingClassName}>Team & College</h3>
            <p className="mt-1 leading-relaxed text-muted">
              Meet the people behind E-Cell and learn more about GCOEA.
            </p>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
              <a href="#team" className={linkClassName}>
                Meet the team
              </a>
              <a
                href="https://gcoea.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClassName}
              >
                Visit college website
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
