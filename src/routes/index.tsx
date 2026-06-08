import Link from "@/components/site/Link";
import { useEffect, useState } from "react";
import {
  Search,
  Users,
  Calendar,
  Phone,
  ArrowRight,
  Compass,
  Shield,
  Heart,
  GraduationCap,
  IndianRupee,
  MapPin,
} from "lucide-react";
import { heroSlides, destinations, packages, testimonials, galleryImages } from "@/data/site";
import SectionHeader from "@/components/site/SectionHeader";
import DestinationCard from "@/components/site/DestinationCard";
import PackageCard from "@/components/site/PackageCard";
import TestimonialCard from "@/components/site/TestimonialCard";

const routeMeta = {
  head: () => ({
    meta: [
      { title: "Derivative Bharat — Heritage Group Tours of India" },
      {
        name: "description",
        content:
          "Explore India's glorious history with curated heritage group tours to forts, palaces, temples and ancient cities.",
      },
      { property: "og:title", content: "Derivative Bharat — Heritage Group Tours of India" },
      {
        property: "og:description",
        content: "Curated heritage group tours to India's iconic historical destinations.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
};

export default function Home() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ${i === slide ? "opacity-100" : "opacity-0"}`}
          >
            <img src={s.src} alt={s.title} className="w-full h-full object-cover scale-105" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1a0d0d]/60 via-[#1a0d0d]/40 to-[#1a0d0d]/80" />
          </div>
        ))}
        <div className="relative z-10 h-full container-x flex flex-col justify-center items-start text-white">
          <span className="eyebrow !text-[var(--gold)] animate-fade-up">Heritage Group Tours</span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl max-w-4xl mt-4 animate-fade-up delay-100 leading-[1.05]">
            Explore India's Glorious History With{" "}
            <span className="text-[var(--gold)]">Derivative Bharat</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85 animate-fade-up delay-200">
            Curated heritage group tours to forts, palaces, temples, ancient cities and cultural
            landmarks across India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up delay-300">
            <Link to="/packages" className="btn-gold">
              Explore Tours <ArrowRight size={16} />
            </Link>
            <Link to="/group-tours" className="btn-outline">
              Plan Group Trip
            </Link>
          </div>

          <div className="absolute bottom-8 left-0 right-0 container-x flex items-center justify-between text-white/80">
            <div className="text-sm animate-fade-in delay-500">
              <span className="text-[var(--gold)]">{String(slide + 1).padStart(2, "0")}</span> /{" "}
              {String(heroSlides.length).padStart(2, "0")} — {heroSlides[slide].title}
            </div>
            <div className="hidden md:flex gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`slide ${i + 1}`}
                  onClick={() => setSlide(i)}
                  className={`h-1 rounded-full transition-all ${i === slide ? "w-10 bg-[var(--gold)]" : "w-5 bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ENQUIRY */}
      <section className="relative -mt-20 z-20 container-x">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Enquiry sent! We'll be in touch shortly.");
          }}
          className="bg-card rounded-2xl shadow-[var(--shadow-lift)] border border-border/60 p-5 md:p-6 grid gap-3 md:grid-cols-5 animate-fade-up"
        >
          <Field icon={<MapPin size={16} />} label="Destination">
            <select className="field">
              <option>Any destination</option>
              {destinations.map((d) => (
                <option key={d.slug}>{d.name}</option>
              ))}
            </select>
          </Field>
          <Field icon={<Users size={16} />} label="Group Size">
            <input type="number" min={1} defaultValue={2} className="field" />
          </Field>
          <Field icon={<Calendar size={16} />} label="Travel Month">
            <input type="month" className="field" />
          </Field>
          <Field icon={<Phone size={16} />} label="Phone">
            <input type="tel" required placeholder="+91" className="field" />
          </Field>
          <button className="btn-primary h-12 md:mt-auto">
            <Search size={16} /> Enquire
          </button>
        </form>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeader
            eyebrow="Popular Destinations"
            title="Heritage corners of Bharat"
            subtitle="Carefully chosen places where history lives — palaces, temples, caves and citadels that shaped India."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.slice(0, 8).map((d) => (
              <DestinationCard key={d.slug} d={d} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/destinations" className="btn-primary">
              View All Destinations <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section-y bg-soft">
        <div className="container-x">
          <SectionHeader eyebrow="Why Choose Us" title="Heritage travel, done thoughtfully" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                Icon: Compass,
                t: "Expert Heritage Guides",
                d: "Historians and storytellers who bring monuments to life.",
              },
              {
                Icon: Users,
                t: "Comfortable Group Travel",
                d: "Curated coaches, hotels and pacing built for groups.",
              },
              {
                Icon: Heart,
                t: "Customized Itineraries",
                d: "Tailored journeys for schools, families and corporates.",
              },
              {
                Icon: GraduationCap,
                t: "Student & Corporate Tours",
                d: "Educational and cultural programmes that delight.",
              },
              {
                Icon: Shield,
                t: "Safe & Managed Trips",
                d: "Verified partners, 24×7 support, end-to-end care.",
              },
              {
                Icon: IndianRupee,
                t: "Affordable Packages",
                d: "Group pricing without compromising the experience.",
              },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="bg-card rounded-2xl p-7 border border-border/60 card-lift">
                <div className="w-12 h-12 rounded-xl grid place-items-center bg-primary/10 text-primary">
                  <Icon />
                </div>
                <h3 className="mt-4 font-display text-xl text-primary">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeader
            eyebrow="Featured Packages"
            title="Curated heritage journeys"
            subtitle="Hand-picked itineraries with everything taken care of — stay, transport, guides and stories."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.slice(0, 6).map((p) => (
              <PackageCard key={p.slug} p={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/packages" className="btn-gold">
              All Tour Packages <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* GROUP TOURS */}
      <section className="section-y bg-soft">
        <div className="container-x grid gap-12 lg:grid-cols-2 items-center">
          <div className="animate-fade-up">
            <span className="eyebrow">Group Tours</span>
            <h2 className="font-display text-3xl md:text-5xl mt-3 text-primary">
              Travel together. Learn together.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From school heritage trips to corporate cultural retreats — we organise large-group
              travel with the care of a private tour.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-sm">
              {[
                "School Heritage Trips",
                "College Educational Tours",
                "Corporate Cultural Tours",
                "Family Group Tours",
                "Senior Citizen Tours",
                "Cultural Communities",
              ].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" /> {x}
                </li>
              ))}
            </ul>
            <Link to="/group-tours" className="btn-primary mt-8">
              Plan a Group Trip <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={heroSlides[1].src}
              alt=""
              loading="lazy"
              className="rounded-2xl aspect-[3/4] object-cover w-full"
            />
            <img
              src={heroSlides[3].src}
              alt=""
              loading="lazy"
              className="rounded-2xl aspect-[3/4] object-cover w-full mt-10"
            />
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Your Experience" title="From idea to memory" />
          <div className="relative grid gap-8 md:grid-cols-3 lg:grid-cols-6">
            {[
              "Research & Planning",
              "Destination Selection",
              "Comfortable Travel",
              "Guided Heritage Walk",
              "Cultural Experience",
              "Memorable Return",
            ].map((s, i) => (
              <div
                key={s}
                className="text-center animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-primary text-primary-foreground grid place-items-center font-display text-xl shadow-[var(--shadow-soft)]">
                  {i + 1}
                </div>
                <h4 className="mt-3 font-semibold text-foreground">{s}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section-y bg-soft">
        <div className="container-x">
          <SectionHeader eyebrow="Gallery" title="Glimpses from our journeys" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.slice(0, 8).map((g, i) => (
              <div
                key={i}
                className={`img-zoom rounded-xl overflow-hidden ${i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/gallery" className="btn-primary">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Travellers' Voices" title="Stories from our groups" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroSlides[0].src} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container-x text-center text-white animate-fade-up">
          <span className="eyebrow !text-[var(--gold)]">Begin your journey</span>
          <h2 className="font-display text-4xl md:text-6xl mt-4">
            Ready to Discover the Real Bharat?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-white/80">
            Tell us your group, your dates and your interests — we'll craft a heritage tour you'll
            remember forever.
          </p>
          <Link to="/contact" className="btn-gold mt-8">
            Book Your Heritage Tour <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

function Field({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
        {icon} {label}
      </span>
      <div className="mt-1.5">{children}</div>
      <style>{`.field{width:100%;height:44px;padding:0 .75rem;border-radius:10px;border:1px solid var(--border);background:var(--background);font-size:.9rem;outline:none;transition:border .2s,box-shadow .2s}.field:focus{border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in oklab, var(--gold) 25%, transparent)}`}</style>
    </label>
  );
}
