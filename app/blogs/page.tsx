import Link from "next/link";
import blogPosts from "./blogs.json";

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-bg px-4 pb-16 font-display text-fg sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-5xl pt-6">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-bg/25 px-4 py-2 text-sm font-medium text-fg backdrop-blur-xl transition-colors hover:border-white/30 hover:bg-surface focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span aria-hidden="true">←</span>
          Back to home
        </Link>

        <header className="mb-10 pt-10 sm:mb-14 sm:pt-14">
          <p className="text-xs font-medium tracking-[0.12em] text-muted sm:text-sm">
            E-CELL GCOEA · JOURNAL
          </p>
          <h1 className="mt-4 text-[36px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[56px]">
            Ideas, insights &amp; inspiration
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Explore stories on entrepreneurship, consumer behavior, and the
            ideas shaping tomorrow&apos;s ventures.
          </p>
        </header>

        <div className="border-t border-line">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="grid gap-3 border-b border-line py-5 sm:grid-cols-[11rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5"
            >
              <time className="text-sm text-muted">{post.date}</time>
              <div>
                <h2 className="text-xl leading-snug tracking-tight">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {post.description}
                </p>
              </div>
              <Link
                href={post.link}
                aria-label={`Read ${post.title}`}
                className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-primary focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
