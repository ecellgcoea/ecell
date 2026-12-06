type TeamMember = {
  image: string;
  name: string;
  role: string;
};

const teamMembers: TeamMember[] = [
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/20250323_205135%20-%20Aashutosh%20Timane.jpg",
    name: "Aashutosh Timane",
    role: "President | E-Cell GCOEA",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/InShot_20260815_104138662%20-%20Riddhi%20Dongre.png",
    name: "Riddhi Dongre",
    role: "Vice President | E-Cell GCOEA",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/IMG-20251218-WA0045%20-%20Saee%20Adulkar.jpg",
    name: "Saee Adulkar",
    role: "Coordinator | E-Sammelan",
  },
  {
    image:
      "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/IMG_20251219_105319%20-%20Rohan%20Kute.jpg",
    name: "Rohan Kute",
    role: "Coordinator | E-Sammelan",
  },
  {
    image:"https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/Team/IMG_8624%20-%20Akshaywardhan%20Wankhade.jpeg",
    name: "Akshaywardhan Wankhade",
    role: "NEC Lead",
  },
];

export default function Team() {
  return (
    <section id="team" className="bg-bg px-3 py-10 text-fg sm:px-6">
      <div className="mx-auto max-w-259">
        <header className="mb-8 flex flex-col items-start gap-5 md:mb-12 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-sm text-3xl leading-[1.1] tracking-tight md:text-4xl">
            Meet the Team
          </h2>
          <p className="max-w-xl text-md leading-relaxed text-muted">
            The people building experiences and opportunities with E-Cell
            GCOEA.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-2.5"
            >
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                decoding="async"
                className="aspect-3/4 w-full rounded-lg bg-bg object-cover"
              />
              <div className="px-3 pt-5 pb-3">
                <h3 className="mb-1.5 text-xl font-bold">{member.name}</h3>
                <p className="leading-normal text-muted">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}