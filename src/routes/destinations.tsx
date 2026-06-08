import { useMemo, useState } from "react";
import Breadcrumb from "@/components/site/Breadcrumb";
import DestinationCard from "@/components/site/DestinationCard";
import { destinations } from "@/data/site";
import heroHampi from "@/assets/hero-hampi.jpg";

const REGIONS = ["All", "North", "South", "West", "Central"] as const;
const CATS = [
  "All",
  "Forts & Palaces",
  "Ancient Temples",
  "Caves & Monuments",
  "Spiritual Heritage",
] as const;

const routeMeta = {
  head: () => ({
    meta: [
      { title: "Historical Destinations — Derivative Bharat" },
      {
        name: "description",
        content:
          "Browse historical destinations across India — Hampi, Jaipur, Udaipur, Agra, Varanasi, Khajuraho and more.",
      },
      { property: "og:title", content: "Historical Destinations — Derivative Bharat" },
      {
        property: "og:description",
        content: "Explore India's most iconic heritage destinations with curated group tours.",
      },
      { property: "og:url", content: "/destinations" },
    ],
    links: [{ rel: "canonical", href: "/destinations" }],
  }),
};

export default function DestinationsPage() {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");

  const filtered = useMemo(
    () =>
      destinations.filter(
        (d) => (region === "All" || d.region === region) && (cat === "All" || d.category === cat),
      ),
    [region, cat],
  );

  return (
    <>
      <Breadcrumb
        title="Historical Destinations"
        subtitle="From the deserts of Rajasthan to the temple coasts of the South — discover India's heritage."
        crumbs={[{ label: "Destinations" }]}
        image={heroHampi}
      />

      <section className="section-y">
        <div className="container-x">
          {/* Filters */}
          <div className="bg-card rounded-2xl p-5 md:p-6 border border-border/60 mb-10 flex flex-col gap-4">
            <Pills
              label="Region"
              items={REGIONS as readonly string[]}
              active={region}
              onChange={(v) => setRegion(v as typeof region)}
            />
            <Pills
              label="Category"
              items={CATS as readonly string[]}
              active={cat}
              onChange={(v) => setCat(v as typeof cat)}
            />
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">
              No destinations match these filters.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((d) => (
                <article
                  key={d.slug}
                  className="bg-card rounded-2xl overflow-hidden card-lift border border-border/60"
                >
                  <div className="img-zoom aspect-[5/3] relative">
                    <img
                      src={d.image}
                      alt={d.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[var(--gold)] text-[#1a0d0d] text-[11px] font-semibold px-3 py-1 rounded-full uppercase">
                      {d.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-muted-foreground">
                      {d.state} · {d.region} India
                    </div>
                    <h3 className="font-display text-2xl mt-1 text-primary">{d.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{d.description}</p>
                    <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                      <Meta label="Best Time" value={d.bestTime} />
                      <Meta label="Ideal Duration" value={d.duration} />
                    </dl>
                    <button className="btn-primary mt-5 w-full text-sm">Explore Tour</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* helper card list reuse */}
      <section className="hidden">
        {destinations.map((d) => (
          <DestinationCard key={d.slug} d={d} />
        ))}
      </section>
    </>
  );
}

function Pills({
  label,
  items,
  active,
  onChange,
}: {
  label: string;
  items: readonly string[];
  active: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">{label}</div>
      <div className="flex flex-wrap gap-2">
        {items.map((x) => (
          <button
            key={x}
            onClick={() => onChange(x)}
            className={`px-4 py-1.5 rounded-full text-sm border transition ${active === x ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-foreground/70 hover:border-primary hover:text-primary"}`}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-soft rounded-lg p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-foreground font-medium mt-0.5">{value}</div>
    </div>
  );
}
