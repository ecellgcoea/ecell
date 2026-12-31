"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import blogPosts from "@/app/blogs/blogs.json";
import Reveal from "@/components/ui/Reveal";

const posts = blogPosts.slice(0, 5);

function BlogPost({ post }: { post: (typeof blogPosts)[number] }) {
  const [isOpen, setIsOpen] = useState(false);
  const descriptionId = `blog-description-${post.id}`;

  return (
    <article className="border-b border-line">
      <div className="flex items-start gap-3 py-4 sm:py-5">
        <h3 className="min-w-0 flex-1">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={descriptionId}
            onClick={() => setIsOpen((open) => !open)}
            className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)] items-start gap-y-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary sm:grid-cols-[15rem_minmax(0,1fr)] sm:gap-x-5"
          >
            <time className="col-start-1 row-start-1 whitespace-nowrap text-sm text-muted">
              {post.date}
            </time>
            <span className="col-start-1 row-start-2 min-w-0 text-xl leading-snug tracking-tight text-fg/85 sm:col-start-2 sm:row-start-1 sm:text-2xl">
              {post.title}
            </span>
          </button>
        </h3>
        <Link
          href={post.link}
          aria-label={`Read ${post.title}`}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-primary focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowUpRightIcon size={20} aria-hidden="true" />
        </Link>
      </div>
      <div
        id={descriptionId}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-muted sm:ml-[calc(15rem+1.25rem)] sm:max-w-2xl sm:text-md">
            {post.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Blogs() {
  return (
    <section
      id="blogs"
      className="bg-bg px-3 py-10 text-fg sm:px-6"
      aria-labelledby="blogs-heading"
    >
      <div className="mx-auto max-w-259">
        <Reveal>
          <header className="mb-8 md:mb-12">
            <h2
              id="blogs-heading"
              className="text-3xl leading-[1.1] tracking-tight md:text-4xl"
            >
              Ideas, insights &amp; inspiration
            </h2>
            <p className="mt-3 max-w-xl text-md leading-relaxed text-muted">
              Explore stories on entrepreneurship, consumer behavior, and the
              ideas shaping tomorrow&apos;s ventures.
            </p>
          </header>
        </Reveal>

        <div className="border-t border-line">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={0.06 * index}>
              <BlogPost post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
