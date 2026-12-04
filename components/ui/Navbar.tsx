"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EqualsIcon, XIcon } from "@phosphor-icons/react";

const links = [
  { label: "About", href: "/#about" },
  { label: "Events", href: "/#events" },
  { label: "Team", href: "/team" },
  { label: "Blogs", href: "/blogs" },
];

const text =
  "text-[15px] font-medium leading-none text-fg transition-colors hover:text-accent";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="z-50 px-3 font-display">
      <nav className="mx-auto max-w-5xl rounded-2xl border border-white/15 bg-bg/25 backdrop-blur-xl">
        <div className="flex h-fit py-1 items-center justify-between px-[11px]">
          <Link
            href="/"
            onClick={close}
            className="flex items-center gap-2 text-[22px] font-bold tracking-tight text-fg"
          >
            <Image
              src="https://ik.imagekit.io/ecellgcoea/ecell-website/ecellLogo.webp"
              alt=""
              width={34}
              height={34}
              unoptimized
            />
            E-CELL
          </Link>

          <ul className="hidden items-cente gap-9 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={text}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 lg:gap-7">
            <Link href="/#contact" className={`hidden lg:block ${text}`}>
              Contact
            </Link>
            <Link
              href="/#contact"
              onClick={close}
              className="hidden sm:block px-[24px]
       rounded-[13px] bg-fg py-[8px]
       text-[15px] font-medium tracking-[-0.01em] text-surface no-underline
       shadow-[inset_0_1px_rgba(255,255,255,0.07),inset_0_0_0_1px_rgba(255,255,255,0.04)]"
            >
              Join Us
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center text-fg lg:hidden"
            >
              {open ? <XIcon size={26} /> : <EqualsIcon size={28} />}
            </button>
          </div>
        </div>

        {open && (
          <ul
            id="mobile-menu"
            className="border-t border-white/10 p-2 lg:hidden"
          >
            {[...links, { label: "Contact", href: "/#contact" }].map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-3 font-medium text-fg hover:bg-surface"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
