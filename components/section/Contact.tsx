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

export default function Contact() {
  return (
    <div className="min-h-screen bg-bg ">
      <div className="max-w-259 mx-auto py-[48px] flex flex-row ">
        <div className="flex-1">
          <h1 className="font-medium leading-[48px] text-fg text-[48px]"> Let’s Build Something Extraordinary Together</h1>
          <p className="mt-[20px] text-muted">Have a startup idea, want to collaborate as a sponsor, or looking to join our next flagship event? Reach out to our team and let’s turn bold ideas into real-world ventures.</p>
          <div>
            <button className="mt-[36px] py-0 px-[24px]
       rounded-[12px] bg-primary h-[40px] sm:h-[48px]
       text-[15px] font-medium tracking-[-0.01em] text-fg no-underline
       shadow-[inset_0_1px_rgba(255,255,255,0.07),inset_0_0_0_1px_rgba(255,255,255,0.04)]">Send a email</button>
          </div>
        </div>
        <div className="flex-1">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-fg/10 bg-fg/[0.03] p-6">
              <div className="flex items-center gap-3">
                <UsersThreeIcon size={22} />
                <h2 className="font-medium text-fg">Connect with us</h2>
              </div>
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
            </div>

            <div className="rounded-2xl border border-fg/10 bg-fg/[0.03] p-6">
              <div className="flex items-center gap-3">
                <EnvelopeSimpleIcon size={22} />
                <h2 className="font-medium text-fg">Email us</h2>
              </div>
              <a
                href="mailto:ecellgcoea@gmail.com"
                className="mt-4 inline-block text-muted transition-colors hover:text-fg"
              >
                ecellgcoea@gmail.com
              </a>
            </div>

            <div className="rounded-2xl border border-fg/10 bg-fg/[0.03] p-6">
              <div className="flex items-center gap-3">
                <MapPinIcon size={22} />
                <h2 className="font-medium text-fg">Find us</h2>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Government+College+of+Engineering+Amravati"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-muted transition-colors hover:text-fg"
              >
                Government College of Engineering, Amravati · View on Maps
              </a>
            </div>

            <div className="rounded-2xl border border-fg/10 bg-fg/[0.03] p-6">
              <div className="flex items-center gap-3">
                <UsersThreeIcon size={22} />
                <h2 className="font-medium text-fg">Get involved</h2>
              </div>
              <p className="mt-4 text-muted">
                Have an idea or want to collaborate? Reach out and build with us.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
