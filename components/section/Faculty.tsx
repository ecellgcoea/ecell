import Reveal from "@/components/ui/Reveal";

type FacultyMember = {
  image: string;
  label: string;
  label2: string;
};

const facultyMembers: FacultyMember[] = [
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/faculty/ammahalle.webp",
    label: "Dr. A. M. Mahalle",
    label2: "Principal, GCOEA",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/faculty/rmmetkar.webp",
    label: "Prof. R. M. Metkar",
    label2: "Dean Research & Innovation, GCoE Amravati",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/faculty/rbsharma.webp",
    label: "Dr. R. B. Sharma",
    label2: "Faculty Advisor of E-Cell GCOEA",
  },
];

export default function Faculty() {
  return (
    <section id="faculty" className="bg-bg py-10 text-fg sm:py-14">
      <div className="mx-auto max-w-259 px-3 sm:px-6">
        <Reveal>
          <header className="mb-8 flex flex-col items-start gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
            <h2 className="shrink-0 text-3xl leading-[1.1] tracking-tight md:text-4xl">
              Our Faculty
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base md:text-right">
              Meet the faculty leaders guiding innovation, research, and
              entrepreneurship at E-Cell GCOEA.
            </p>
          </header>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
          {facultyMembers.map((member, index) => (
            <Reveal
              key={member.label}
              className="h-full"
              delay={0.12 * index}
            >
              <article className="h-full overflow-hidden rounded-xl border border-line bg-surface p-2 sm:rounded-2xl sm:border sm:p-2.5">
                <img
                  src={member.image}
                  alt={member.label}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full rounded-lg bg-bg object-cover object-top sm:aspect-[4/5]"
                />
                <div className="px-1 pb-2 pt-3 sm:px-3 sm:pb-3 sm:pt-5">
                  <h3 className="text-base leading-tight font-medium sm:text-xl sm:font-medium">
                    {member.label}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-muted sm:mt-2 sm:text-base">
                    {member.label2}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}