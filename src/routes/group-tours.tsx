import { useState } from "react";
import Breadcrumb from "@/components/site/Breadcrumb";
import SectionHeader from "@/components/site/SectionHeader";
import heroAjanta from "@/assets/hero-ajanta.jpg";
import {
  GraduationCap,
  Building2,
  Briefcase,
  Heart,
  Users,
  ShieldCheck,
  BadgePercent,
  ChefHat,
  Map,
  UserCheck,
} from "lucide-react";

const routeMeta = {
  head: () => ({
    meta: [
      { title: "Group Tours — Derivative Bharat" },
      {
        name: "description",
        content:
          "Heritage group tours for schools, colleges, corporates, families and cultural groups across India.",
      },
      { property: "og:title", content: "Group Tours — Derivative Bharat" },
      {
        property: "og:description",
        content: "Plan school, college, corporate or family heritage tours in India.",
      },
      { property: "og:url", content: "/group-tours" },
    ],
    links: [{ rel: "canonical", href: "/group-tours" }],
  }),
};

export default function GroupTours() {
  return (
    <>
      <Breadcrumb
        title="Group Tours"
        subtitle="Heritage journeys designed for schools, colleges, corporates and families."
        crumbs={[{ label: "Group Tours" }]}
        image={heroAjanta}
      />

      <section className="section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Who we travel with" title="Tours for every kind of group" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { Icon: GraduationCap, t: "School Tours" },
              { Icon: Building2, t: "College Tours" },
              { Icon: Briefcase, t: "Corporate Tours" },
              { Icon: Heart, t: "Family Tours" },
              { Icon: Users, t: "Cultural Groups" },
            ].map(({ Icon, t }) => (
              <div
                key={t}
                className="bg-card rounded-2xl p-6 border border-border/60 card-lift text-center"
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 text-primary grid place-items-center">
                  <Icon />
                </div>
                <h3 className="mt-4 font-display text-lg text-primary">{t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-soft">
        <div className="container-x">
          <SectionHeader eyebrow="What's included" title="Benefits of travelling with us" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                Icon: UserCheck,
                t: "Dedicated coordinator",
                d: "A single point of contact through planning and travel.",
              },
              {
                Icon: ShieldCheck,
                t: "Safe travel planning",
                d: "Verified vendors, sanitised vehicles, 24×7 support.",
              },
              {
                Icon: BadgePercent,
                t: "Group discounts",
                d: "Honest group pricing on stays, transport and meals.",
              },
              {
                Icon: Map,
                t: "Certified guides",
                d: "Heritage specialists with academic backgrounds.",
              },
              {
                Icon: ChefHat,
                t: "Food & stay arranged",
                d: "Vegetarian / Jain options and family-friendly hotels.",
              },
              {
                Icon: Users,
                t: "Custom itinerary",
                d: "Pace, sites and activities tailored to your group.",
              },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="bg-card rounded-2xl p-6 border border-border/60 card-lift">
                <div className="w-11 h-11 rounded-xl bg-[var(--gold)]/15 text-[var(--gold)] grid place-items-center">
                  <Icon />
                </div>
                <h3 className="mt-4 font-display text-xl text-primary">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x max-w-3xl">
          <SectionHeader
            eyebrow="Group Enquiry"
            title="Tell us about your group"
            subtitle="Share a few details and our team will revert within 24 hours with a tailored proposal."
          />
          <GroupForm />
        </div>
      </section>
    </>
  );
}

function GroupForm() {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        if (!f.get("name") || !f.get("phone") || !f.get("email")) {
          setErr("Please fill all required fields.");
          return;
        }
        setErr("");
        setSent(true);
        (e.currentTarget as HTMLFormElement).reset();
      }}
      className="bg-card rounded-2xl p-6 md:p-8 border border-border/60 grid gap-4 md:grid-cols-2"
    >
      <Input label="Organisation / Name *" name="name" />
      <Input label="Group Type" name="type" placeholder="School / Corporate / Family" />
      <Input label="Phone *" name="phone" type="tel" />
      <Input label="Email *" name="email" type="email" />
      <Input label="Group Size" name="size" type="number" />
      <Input label="Preferred Destination" name="destination" />
      <Input label="Travel Date" name="date" type="date" />
      <Input label="Budget per person" name="budget" placeholder="₹" />
      <div className="md:col-span-2">
        <label className="block">
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Message
          </span>
          <textarea
            name="message"
            rows={4}
            className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30"
          />
        </label>
      </div>
      <div className="md:col-span-2 flex items-center justify-between gap-4">
        {err ? (
          <p className="text-sm text-destructive">{err}</p>
        ) : sent ? (
          <p className="text-sm text-accent">Thanks! Our team will contact you shortly.</p>
        ) : (
          <span />
        )}
        <button className="btn-primary">Submit Enquiry</button>
      </div>
    </form>
  );
}

function Input({
  label,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        {...rest}
        className="mt-1.5 w-full h-11 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30"
      />
    </label>
  );
}
