"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react";

export default function BlogNavbar() {
  return (
    <nav
      aria-label="Blog navigation"
      className="mx-auto max-w-3xl px-4 pt-5"
    >
      <Link
        href="/"
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-300 transition-colors hover:border-neutral-500 hover:text-neutral-100 focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <ArrowLeftIcon size={18} aria-hidden="true" />
        Back to home
      </Link>
    </nav>
  );
}
