import Link from "@/components/site/Link";
import { packages, SITE, type Package } from "@/data/site";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  HelpCircle,
  IndianRupee,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

type Props = {
  slug: string;
};

const tourDetails: Record<
  string,
  {
    overview: string;
    itinerary: { day: string; title: string; description: string }[];
    exclusions: string[];
    faqs: { question: string; answer: string }[];
  }
> = {
  "hampi-heritage": {
    overview:
      "A story-rich journey through the capital of the Vijayanagara Empire, crafted for travellers who love temples, royal ruins, myths and dramatic landscapes. This tour balances guided exploration, relaxed pacing and golden-hour viewpoints.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival, Virupaksha Temple and Hampi Bazaar",
        description:
          "Arrive in Hospet or Hampi, check in and begin with a guided walk through Virupaksha Temple, Hampi Bazaar and riverside heritage lanes.",
      },
      {
        day: "Day 2",
        title: "Royal Enclosure, Vittala Temple and Stone Chariot",
        description:
          "Explore the Royal Enclosure, Lotus Mahal, Elephant Stables and the iconic Vittala Temple complex before sunset at Matanga Hill.",
      },
      {
        day: "Day 3",
        title: "Coracle moments and departure",
        description:
          "Enjoy a slower morning around the Tungabhadra river, optional local experiences and assisted departure.",
      },
    ],
    exclusions: [
      "Train or flight tickets to the starting point",
      "Camera fees and monument entry tickets",
      "Lunch, personal snacks and beverages",
      "Anything not mentioned in inclusions",
    ],
    faqs: [
      {
        question: "Is Hampi suitable for school or college groups?",
        answer:
          "Yes. The itinerary can include structured learning modules, guide worksheets and safer group movement planning.",
      },
      {
        question: "How much walking is involved?",
        answer:
          "Expect moderate walking on uneven heritage terrain. Comfortable shoes are strongly recommended.",
      },
    ],
  },
  "jaipur-royal": {
    overview:
      "A royal Rajasthan experience covering grand forts, palace museums, astronomy, old-city bazaars and traditional food. The itinerary is ideal for families, student groups and corporate cultural retreats.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival and Pink City orientation",
        description:
          "Check in, enjoy a relaxed city orientation, local market walk and welcome dinner with Rajasthani flavours.",
      },
      {
        day: "Day 2",
        title: "Amber Fort, Panna Meena and Jal Mahal",
        description:
          "Begin with Amber Fort, visit stepwell viewpoints, drive past Jal Mahal and understand Jaipur's royal defence systems.",
      },
      {
        day: "Day 3",
        title: "City Palace, Hawa Mahal and Jantar Mantar",
        description:
          "Explore Jaipur's palace quarter with a heritage guide, followed by craft shopping and optional cultural evening.",
      },
      {
        day: "Day 4",
        title: "Patrika Gate and departure",
        description:
          "Visit a final photo stop, complete checkout and depart with assisted transfers.",
      },
    ],
    exclusions: [
      "Airfare, train fare or intercity tickets",
      "Monument tickets and camera charges",
      "Personal shopping and tips",
      "Optional cultural shows or adventure activities",
    ],
    faqs: [
      {
        question: "Can the Jaipur tour include Chokhi Dhani?",
        answer: "Yes, it can be added as an optional paid evening experience for groups.",
      },
      {
        question: "Is the package customisable?",
        answer: "Yes. Hotel category, meals, transport and pace can be adjusted for your group.",
      },
    ],
  },
};

const defaultExclusions = [
  "Travel to and from the tour starting city",
  "Monument entry tickets, camera fees and permits",
  "Lunch, beverages and personal expenses",
  "Tips, shopping and optional activities",
  "Anything not specifically listed under inclusions",
];

const defaultFaqs = [
  {
    question: "Can this tour be customised?",
    answer:
      "Yes. We can adjust duration, hotel category, transport, meals and sightseeing based on group size and budget.",
  },
  {
    question: "Is this suitable for families and student groups?",
    answer:
      "Yes. We adapt pacing, guide style and logistics for families, schools, colleges, corporates and senior groups.",
  },
  {
    question: "When should we book?",
    answer:
      "For the best hotel and transport availability, booking 3 to 6 weeks in advance is recommended.",
  },
];

function getDayCount(duration: string) {
  const match = duration.match(/\d+/);
  return match ? Number(match[0]) : 3;
}

function buildDefaultItinerary(tour: Package) {
  const days = getDayCount(tour.duration);
  const highlights = tour.highlights.length ? tour.highlights : [tour.destination];
  return Array.from({ length: days }, (_, index) => {
    const highlight = highlights[index % highlights.length];
    if (index === 0) {
      return {
        day: `Day ${index + 1}`,
        title: `Arrival in ${tour.destination}`,
        description: `Arrive, check in and begin with a gentle orientation around ${highlight}, guided by local context and stories.`,
      };
    }
    if (index === days - 1) {
      return {
        day: `Day ${index + 1}`,
        title: "Final heritage visit and departure",
        description: `Cover ${highlight}, enjoy time for photos or local shopping, then depart with assisted transfers.`,
      };
    }
    return {
      day: `Day ${index + 1}`,
      title: `${highlight} and guided exploration`,
      description:
        "Spend the day exploring major monuments, local culture and curated viewpoints with comfortable group pacing.",
    };
  });
}

function getTourDetails(tour: Package) {
  const detail = tourDetails[tour.slug];
  return {
    overview:
      detail?.overview ??
      `${tour.name} is a curated heritage journey through ${tour.destination}, blending guided monument visits, cultural storytelling and comfortable group travel. The experience is designed for travellers who want history, logistics and memorable moments handled with care.`,
    itinerary: detail?.itinerary ?? buildDefaultItinerary(tour),
    exclusions: detail?.exclusions ?? defaultExclusions,
    faqs: detail?.faqs ?? defaultFaqs,
  };
}

export default function PackageDetail({ slug }: Props) {
  const tour = packages.find((p) => p.slug === slug);

  if (!tour) {
    return (
      <section className="min-h-screen pt-40 pb-20">
        <div className="container-x text-center">
          <h1 className="font-display text-5xl text-primary">Tour not found</h1>
          <p className="mt-3 text-muted-foreground">This package may have moved.</p>
          <Link to="/packages" className="btn-primary mt-8">
            Back to Packages
          </Link>
        </div>
      </section>
    );
  }

  const details = getTourDetails(tour);
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(tour.destination)}&output=embed`;
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    `Hi! I want details for ${tour.name}.`,
  )}`;

  return (
    <>
      <section className="relative min-h-[720px] overflow-hidden pt-36 text-white">
        <div className="absolute inset-0 -z-10">
          <img src={tour.image} alt={tour.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0d0d]/75 via-[#1a0d0d]/55 to-[#1a0d0d]" />
        </div>
        <div className="container-x grid min-h-[580px] items-end gap-10 pb-16 lg:grid-cols-[1fr_380px]">
          <div className="max-w-4xl animate-fade-up">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white"
            >
              <ArrowLeft size={16} /> All packages
            </Link>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
                {tour.destination}
              </span>
              <span className="rounded-full bg-[var(--gold)] px-4 py-2 text-sm font-semibold text-[#1a0d0d]">
                {tour.duration}
              </span>
            </div>
            <h1 className="mt-5 font-display text-5xl leading-tight md:text-7xl">{tour.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/82">
              {details.overview}
            </p>
          </div>

          <aside className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
            <div className="text-sm uppercase tracking-wider text-white/60">Starting from</div>
            <div className="mt-1 font-display text-5xl text-[var(--gold)]">{tour.price}</div>
            <div className="mt-1 text-sm text-white/60">
              per person, optional custom pricing available
            </div>
            <div className="mt-6 grid gap-3 text-sm">
              <Info Icon={Clock} label="Duration" value={tour.duration} />
              <Info Icon={MapPin} label="Destination" value={tour.destination} />
              <Info Icon={ShieldCheck} label="Trip style" value="Guided heritage group tour" />
            </div>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="btn-gold mt-7 w-full justify-center"
            >
              Enquire on WhatsApp
            </a>
            <Link to="/contact" className="btn-outline mt-3 w-full justify-center">
              Request Callback
            </Link>
          </aside>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-12">
            <Panel
              eyebrow="About this tour"
              title="A heritage journey with depth, comfort and story"
            >
              <p className="text-muted-foreground leading-relaxed">{details.overview}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {tour.highlights.map((highlight) => (
                  <div key={highlight} className="rounded-xl bg-soft p-4">
                    <Sparkles className="text-[var(--gold)]" size={20} />
                    <div className="mt-3 text-sm font-semibold text-primary">{highlight}</div>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel eyebrow="Itinerary" title="Day-wise travel plan">
              <div className="relative space-y-5">
                {details.itinerary.map((item) => (
                  <div
                    key={item.day}
                    className="grid gap-4 rounded-2xl border border-border/60 bg-card p-5 md:grid-cols-[110px_1fr]"
                  >
                    <div className="font-display text-2xl text-primary">{item.day}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            <div className="grid gap-6 md:grid-cols-2">
              <Panel eyebrow="Includes" title="What is included">
                <ul className="space-y-3">
                  {tour.inclusions.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-foreground/85">
                      <Check className="mt-0.5 shrink-0 text-[var(--gold)]" size={18} /> {item}
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel eyebrow="Excludes" title="What is not included">
                <ul className="space-y-3">
                  {details.exclusions.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-foreground/85">
                      <X className="mt-0.5 shrink-0 text-destructive" size={18} /> {item}
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>

            <Panel eyebrow="FAQs" title="Common questions">
              <div className="grid gap-4">
                {details.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-border/60 bg-card p-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-primary">
                      <span className="flex items-center gap-3">
                        <HelpCircle size={18} className="text-[var(--gold)]" /> {faq.question}
                      </span>
                      <span className="text-xl transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </Panel>
          </div>

          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-[var(--shadow-lift)]">
              <div className="aspect-[4/3]">
                <iframe
                  title={`${tour.destination} map`}
                  src={mapUrl}
                  className="h-full w-full"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={16} /> Location
                </div>
                <h3 className="mt-1 font-display text-2xl text-primary">{tour.destination}</h3>
                <div className="mt-5 grid gap-3">
                  <a href={`tel:${SITE.phone}`} className="btn-primary justify-center">
                    <Phone size={16} /> Call for Best Price
                  </a>
                  <Link to="/contact" className="btn-gold justify-center">
                    <CalendarDays size={16} /> Plan This Tour
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-primary py-16 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="eyebrow !text-[var(--gold)]">Customise your group tour</span>
            <h2 className="mt-2 font-display text-4xl">
              Need different dates, budget or group size?
            </h2>
          </div>
          <Link to="/contact" className="btn-gold">
            Get Custom Quote
          </Link>
        </div>
      </section>
    </>
  );
}

function Info({
  Icon,
  label,
  value,
}: {
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-white/10 p-3">
      <Icon size={18} className="mt-0.5 text-[var(--gold)]" />
      <div>
        <div className="text-xs text-white/50">{label}</div>
        <div className="font-medium text-white">{value}</div>
      </div>
    </div>
  );
}

function Panel({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-2 font-display text-3xl text-primary md:text-4xl">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
