import Image from "next/image";

const milestones = [
  {
    year: "2012",
    title: "MONARK IT is founded",
    text: "Dr. Salim El Bouanani starts a software agency after seeing how hard it was for projects in Europe and North America to find people with both research and engineering skills.",
  },
  {
    year: "2012–2020",
    title: "The network grows",
    text: "PhD consultants and experienced engineers join, and the company works with partners across Europe and North America.",
  },
  {
    year: "2025",
    title: "Qatar",
    text: "MONARK IT L.L.C is established in Qatar. Its platform, ResearchGuide.net, offers project consulting, dedicated R&D teams and follow-up support.",
  },
  {
    year: "2026",
    title: "QSTP",
    text: "ResearchGuide is incubated at Qatar Science & Technology Park.",
  },
];

export default function OurJourney({ id = "about-us" }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-20 bg-background px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">The company behind ResearchGuide</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            ResearchGuide is built by MONARK IT. It connects organizations in Qatar and beyond with vetted PhDs,
            researchers and technical experts.
          </p>
          <ol className="mt-10 border-t border-border">
            {milestones.map((item) => (
              <li key={item.year} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <span className="font-semibold tabular-nums text-foreground">{item.year}</span>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure>
          <Image
            src="/images/IMG_5974.jpg"
            alt="Dr. Salim El Bouanani and Abdelhak Sabri at Web Summit Qatar 2026"
            width={1000}
            height={1250}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="aspect-[4/5] w-full rounded-xl object-cover"
          />
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Dr. Salim El Bouanani (CEO) and Abdelhak Sabri (Sales Director) at Web Summit Qatar 2026.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
