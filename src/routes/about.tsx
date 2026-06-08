import Breadcrumb from "@/components/site/Breadcrumb";
import SectionHeader from "@/components/site/SectionHeader";
import Counter from "@/components/site/Counter";
import heroJaipur from "@/assets/hero-jaipur.jpg";
import heroVaranasi from "@/assets/hero-varanasi.jpg";
import { Eye, Target, Sparkles, BookOpen } from "lucide-react";

const routeMeta = {
  head: () => ({
    meta: [
      { title: "About — Derivative Bharat" },
      {
        name: "description",
        content:
          "About Derivative Bharat — heritage-first group tour company curating cultural journeys across India.",
      },
      { property: "og:title", content: "About — Derivative Bharat" },
      {
        property: "og:description",
        content: "Heritage. Culture. Learning. Discover the story behind Derivative Bharat.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
};

export default function About() {
  return (
    <>
      <Breadcrumb
        title="About Derivative Bharat"
        subtitle="A heritage-first group tour company built on stories, sites and shared discovery."
        crumbs={[{ label: "About" }]}
        image={heroJaipur}
      />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2 items-center">
          <div className="img-zoom rounded-2xl overflow-hidden">
            <img
              src={heroVaranasi}
              alt="Varanasi ghats"
              loading="lazy"
              className="w-full h-[520px] object-cover"
            />
          </div>
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 text-primary">
              Born from a love of Bharat's living history
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Derivative Bharat began with a simple belief — that India's monuments are best
              experienced together, with great storytellers and the people you love. From classrooms
              to corporate teams, we organise heritage journeys that are equal parts learning,
              comfort and wonder.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Across forts and palaces, temples and caves, ghats and old bazaars, every itinerary is
              anchored in research, local relationships and a deep respect for culture.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-soft">
        <div className="container-x">
          <SectionHeader eyebrow="What we stand for" title="Heritage · Culture · Learning" />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                Icon: Target,
                t: "Our Mission",
                d: "To make India's heritage accessible, joyful and educational for groups of every shape and size.",
              },
              {
                Icon: Eye,
                t: "Our Vision",
                d: "To be Bharat's most trusted heritage group travel brand — where stories outlast the journey.",
              },
              {
                Icon: Sparkles,
                t: "What Makes Us Different",
                d: "Historian-led guides, group-first logistics, curated stays and pacing that respects every traveller.",
              },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="bg-card rounded-2xl p-7 border border-border/60 card-lift">
                <div className="w-12 h-12 rounded-xl grid place-items-center bg-[var(--gold)]/15 text-[var(--gold)]">
                  <Icon />
                </div>
                <h3 className="mt-4 font-display text-xl text-primary">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-card rounded-2xl p-8 border border-border/60 grid md:grid-cols-[auto_1fr] gap-6 items-start">
            <div className="w-14 h-14 rounded-xl grid place-items-center bg-primary text-primary-foreground">
              <BookOpen />
            </div>
            <div>
              <h3 className="font-display text-2xl text-primary">Our Approach</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Every Derivative Bharat tour weaves three threads — <em>heritage</em> walks led by
                experts, immersive
                <em> cultural</em> encounters with local artisans and performers, and structured{" "}
                <em>learning</em>
                modules tailored for students, professionals and lifelong travellers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTERS */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div className="container-x grid gap-10 grid-cols-2 md:grid-cols-4">
          <Counter end={420} label="Tours Completed" />
          <Counter end={15800} label="Happy Travellers" />
          <Counter end={38} label="Destinations Covered" />
          <Counter end={260} label="Group Trips Managed" />
        </div>
      </section>
    </>
  );
}
