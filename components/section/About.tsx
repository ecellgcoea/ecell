import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const stats = [
  {
    value: "4+ Years",
    label: "Building community and connections for over 4+ years.",
    brand: "Legacy",
    bg: "bg-[#301425]",
    href: "/team",
  },
  {
    value: "10+ events",
    label: "Hosting 10+ engaging events and counting.",
    brand: "Activities",
    bg: "bg-[#102a14]",
    href: "/#events",
  },
];

// Set `photo` and `avatar` to your own image paths.
type AboutProps = {
  photo?: string;
  avatar?: string;
};

export default function About({ photo, avatar }: AboutProps) {
  return (
    <section id="about" className="bg-bg px-3 py-10 text-fg sm:px-6">
      <div className="mx-auto max-w-259">
        <Reveal>
          <header className="mb-8 flex flex-col items-start gap-5 md:mb-12 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-sm text-3xl leading-[1.1] tracking-tight md:text-4xl">
              Fueling the next wave of student founders
            </h2>
            <Link
              href="/team"
              className="flex justify-center items-center gap-2 py-0 px-[24px]
       rounded-[13px] bg-primary h-[40px] sm:h-[48px]
       text-[15px] font-medium tracking-[-0.01em] text-fg no-underline
       shadow-[inset_0_1px_rgba(255,255,255,0.07),inset_0_0_0_1px_rgba(255,255,255,0.04)]"
            >
              Meet our team
            </Link>
          </header>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-[1.36fr_1fr_1fr] md:gap-5">
          {/* Featured card */}
          <Reveal className="col-span-2 md:col-span-1 md:row-span-2">
            <article className="flex h-full flex-col rounded-2xl bg-[#2b2808] p-2.5">
              <div className="relative aspect-square rounded-lg bg-transparent md:aspect-square">
                <p className="text-balance text-2xl leading-tight tracking-tight lg:text-[30px] lg:leading-[1.2] p-4">
                  Driven by students, for students, the Entrepreneurship Cell at
                  Government College of Engineering, Amravati is the hub for
                  innovation on campus. Our mission is simple: to give every
                  student the confidence, community, and practical skills needed
                  to explore entrepreneurship as a thriving career path.
                </p>
              </div>

              <footer className="mx-2.5 mt-auto pt-10">
                <div className="flex flex-col items-start gap-4 border-t border-black/5 py-4 md:flex-row md:items-center md:justify-between">
                  <span className="text-xl font-bold">✦ Team E-CELL</span>
                </div>
              </footer>
            </article>
          </Reveal>

          {/* Stat cards */}
          {stats.map((s, index) => (
            <Reveal key={s.brand} delay={0.08 * (index + 1)}>
              <Link
                href={s.href}
                className={`flex min-h-52 flex-col rounded-2xl p-4 sm:p-5 ${s.bg} text-[#f2f2f2]`}
              >
                <p className="text-lg leading-snug sm:text-xl">
                  <strong className="block font-semibold">{s.value}</strong>
                  <span className="text-[#f2f2f2dc]">{s.label}</span>
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-black/5 pt-4">
                  <span className="text-lg font-bold sm:text-xl">{s.brand}</span>
                  <span aria-hidden="true">›</span>
                </div>
              </Link>
            </Reveal>
          ))}

          {/* Long quote */}
          <Reveal className="col-span-2" delay={0.16}>
            <article className="text-[#f2f2f2] flex flex-col rounded-2xl bg-[#121212] p-5">
              <blockquote className="text-balance text-2xl leading-tight tracking-tight lg:text-[30px] lg:leading-[1.2]">
                To establish E-Cell GCOEA as the leading entrepreneurial hub in Vidarbha, where students are inspired to innovate, lead and grow, developing not only ventures but also themselves through creativity, collaboration and purpose-driven thinking.
              </blockquote>

              <footer className="mt-auto pt-10">
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="size-11 overflow-hidden rounded-lg bg-black/10">
                      {avatar && (
                        <img
                          src={avatar}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  </div>
                  <span className="text-xl font-bold">// Vision</span>
                </div>
              </footer>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
