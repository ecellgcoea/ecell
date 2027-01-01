import Reveal from "@/components/ui/Reveal";

type Speaker = {
  image: string;
  label: string;
  label2: string;
};

const speakers: Speaker[] = [
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/gpurohit.webp",

    label: "Dr. Gajendra Purohit",
    label2: "Founder, MathsCare",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/sghuge.webp",

    label: "Mr. Sham Ghuge, SPS",
    label2: "Deputy Commissioner Of Police, Amravati",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/sameerkubde.webp",

    label: "Mr. Sameer Kubde",
    label2: "Owner, Kubde Jewellers",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/chandanjha.webp",
    label: "Mr. Chandan Jha",
    label2: "AVP @GeeksforGeeks",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/sachinjadhao.webp",
    label: "Mr. Manoj Bhende",
    label2: "Owner, Ganesha Group",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/speakers/ranjitband.webp",
    label: "Mr. Ranjit Band",
    label2: "Alumnus GCoE Amravati",
  },
];

const fade = "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)";

export default function PortraitCarousel({
  items = speakers,
  title = "Our Speakers & ",
  subtitle = "Meet the inspiring speakers and advisors who share their knowledge, experiences, and practical insights to help shape the next generation of entrepreneurs.",
  secondsPerCard = 6,
}: {
  items?: Speaker[];
  title?: string;
  subtitle?: string;
  secondsPerCard?: number;
}) {
  if (!items.length) return null;

  // Repeat short lists so one group is always wider than the screen
  const repeat = Math.ceil(8 / items.length);
  const group = Array.from({ length: repeat }, () => items).flat();

  return (
    <section className="bg-bg py-10 text-fg">
      <style>
        {`@keyframes pc-scroll{to{transform:translateX(-50%)}}.pc-scrollbar{scrollbar-width:none;-ms-overflow-style:none}.pc-scrollbar::-webkit-scrollbar{display:none}@media(min-width:768px){.pc-mask{mask-image:${fade};-webkit-mask-image:${fade}}}`}
      </style>

      <div className="mx-auto max-w-259 px-3 sm:px-6">
        <Reveal>
          <header className="mb-8 flex flex-col items-start gap-5 md:mb-12 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-sm text-3xl leading-[1.1] tracking-tight md:text-4xl">
              {title} <span className="text-primary">Advisors</span>
            </h2>
            <p className="max-w-xl text-md leading-relaxed text-muted">
              {subtitle}
            </p>
          </header>
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <div
          className="pc-mask pc-scrollbar w-full overflow-x-auto overscroll-x-contain scroll-smooth md:overflow-hidden"
        >
          <div
            className="flex w-max animate-[pc-scroll_linear_infinite_reverse] motion-reduce:animate-none"
            style={{ animationDuration: `${group.length * secondsPerCard}s` }}
          >
            {/* Two identical groups make the loop seamless */}
            {[0, 1].map((copy) => (
              <ul
                className={`flex gap-4 pr-4 ${copy ? "motion-reduce:hidden" : ""}`}
                key={copy}
                aria-hidden={copy === 1}
              >
                {group.map((person, i) => (
                  <li
                    className={`flex w-[clamp(240px,70vw,340px)] shrink-0 flex-col rounded-2xl border border-line bg-surface p-2.5 ${i >= items.length ? "motion-reduce:hidden" : ""}`}
                    key={i}
                    aria-hidden={i >= items.length}
                  >
                    <img
                      src={person.image}
                      alt={person.label}
                      draggable="false"
                      loading="lazy"
                      decoding="async"
                      className="aspect-3/4 w-full rounded-lg bg-bg object-cover"
                    />
                    <div className="px-3 pt-5 pb-3">
                      <h3 className="mb-1.5 text-xl font-medium">
                        {person.label}
                      </h3>
                      <p className="leading-normal text-muted">
                        {person.label2}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
