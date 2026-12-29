"use client";

import { useState } from "react";

const posts = [
  {
    date: "Oct 30, 2026",
    dateTime: "2026-10-30",
    title: "What a good design critique sounds like",
    category: "Design",
    excerpt:
      "A thoughtful critique focuses on the problem, makes room for different perspectives, and gives a team a clearer next step.",
  },
  {
    date: "Oct 23, 2026",
    dateTime: "2026-10-23",
    title: "Writing decisions down before they disappear",
    category: "Process",
    excerpt:
      "A lightweight decision log helps teams preserve context, revisit assumptions, and keep moving without repeating old conversations.",
  },
  {
    date: "Oct 16, 2026",
    dateTime: "2026-10-16",
    title: "Small teams, fewer tools",
    category: "Operations",
    excerpt:
      "Early teams can spend less time managing tools by choosing a few simple systems that support the way they already work.",
  },
  {
    date: "Oct 9, 2026",
    dateTime: "2026-10-09",
    title: "The week after launch",
    category: "Product",
    excerpt:
      "Launch is a beginning: listen closely, learn from what people do, and use those observations to decide what to improve next.",
  },
  {
    date: "Oct 2, 2026",
    dateTime: "2026-10-02",
    title: "Onboarding is a conversation, not a checklist",
    category: "Culture",
    excerpt:
      "The best onboarding makes space for questions and relationships, helping new teammates understand the people behind the process.",
  },
];

function BlogPost({ post }: { post: (typeof posts)[number] }) {
  const [isOpen, setIsOpen] = useState(false);
  const excerptId = `blog-excerpt-${post.dateTime}`;

  return (
    <article className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={excerptId}
          onClick={() => setIsOpen((open) => !open)}
          className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-x-3 gap-y-2 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary sm:grid-cols-[8rem_minmax(0,1fr)_6rem_1rem] sm:gap-x-5 sm:py-5"
        >
          <time
            dateTime={post.dateTime}
            className="col-start-1 row-start-1 whitespace-nowrap text-sm text-muted sm:row-start-1"
          >
            {post.date}
          </time>
          <span className="col-start-1 col-span-2 row-start-2 min-w-0 text-xl leading-snug tracking-tight text-fg/85 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:text-2xl">
            {post.title}
          </span>
          <span className="col-start-2 row-start-1 whitespace-nowrap text-right text-sm text-muted sm:col-start-3 sm:row-start-1">
            {post.category}
          </span>
          <span
            aria-hidden="true"
            className={`col-start-3 row-span-2 row-start-1 text-center text-xl leading-none text-muted transition-transform duration-300 motion-reduce:transition-none sm:col-start-4 sm:row-span-1 sm:row-start-1 ${
              isOpen ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={excerptId}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-muted sm:ml-[calc(8rem+1.25rem)] sm:max-w-2xl sm:text-md">
            {post.excerpt}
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
        <header className="mb-8 md:mb-12">
          <h2
            id="blogs-heading"
            className="text-3xl leading-[1.1] tracking-tight md:text-4xl"
          >
            From the journal
          </h2>
          <p className="mt-3 max-w-xl text-md leading-relaxed text-muted">
            Notes on planning, critique and shipping from the people building
            the product.
          </p>
        </header>

        <div className="border-t border-line">
          {posts.map((post) => (
            <BlogPost key={post.dateTime} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}