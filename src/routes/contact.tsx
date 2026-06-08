import { useState } from "react";
import Breadcrumb from "@/components/site/Breadcrumb";
import { SITE } from "@/data/site";
import heroJaipur from "@/assets/hero-jaipur.jpg";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const routeMeta = {
  head: () => ({
    meta: [
      { title: "Contact — Derivative Bharat" },
      {
        name: "description",
        content:
          "Get in touch with Derivative Bharat to plan your next heritage group tour in India.",
      },
      { property: "og:title", content: "Contact — Derivative Bharat" },
      { property: "og:description", content: "Plan your heritage group tour — talk to our team." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
};

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const newErr: Record<string, string> = {};
    if (!String(f.get("name") || "").trim()) newErr.name = "Required";
    const phone = String(f.get("phone") || "");
    if (!/^[+\d\s-]{7,}$/.test(phone)) newErr.phone = "Enter a valid phone";
    const email = String(f.get("email") || "");
    if (!/^\S+@\S+\.\S+$/.test(email)) newErr.email = "Enter a valid email";
    if (!String(f.get("message") || "").trim()) newErr.message = "Required";
    setErrors(newErr);
    if (Object.keys(newErr).length === 0) {
      setSent(true);
      (e.currentTarget as HTMLFormElement).reset();
      setTimeout(() => setSent(false), 5000);
    }
  };

  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi! I'd like to plan a heritage tour.")}`;

  return (
    <>
      <Breadcrumb
        title="Contact Us"
        subtitle="Speak to a heritage travel expert — we'll craft a journey for your group."
        crumbs={[{ label: "Contact" }]}
        image={heroJaipur}
      />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          {/* Info */}
          <aside className="space-y-4">
            <InfoCard
              Icon={Phone}
              title="Call us"
              lines={[SITE.phone, "Mon–Sat · 10am – 7pm IST"]}
            />
            <InfoCard Icon={Mail} title="Email" lines={[SITE.email]} />
            <InfoCard Icon={MapPin} title="Office" lines={[SITE.address]} />
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white p-5 rounded-2xl hover:brightness-110 transition"
            >
              <MessageCircle />{" "}
              <div>
                <div className="font-semibold">Chat on WhatsApp</div>
                <div className="text-xs opacity-90">Get an instant reply</div>
              </div>
            </a>
            <div className="rounded-2xl overflow-hidden border border-border/60 aspect-[4/3]">
              <iframe
                title="Map"
                src="https://www.google.com/maps?q=India+Gate+New+Delhi&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>

          {/* Form */}
          <form
            onSubmit={onSubmit}
            className="bg-card rounded-2xl p-6 md:p-8 border border-border/60 grid gap-4 md:grid-cols-2 h-fit"
          >
            <Field name="name" label="Full Name *" error={errors.name} />
            <Field name="phone" label="Phone *" type="tel" error={errors.phone} />
            <Field name="email" label="Email *" type="email" error={errors.email} />
            <Field name="destination" label="Tour Destination" placeholder="e.g. Hampi" />
            <Field name="groupSize" label="Group Size" type="number" />
            <Field name="date" label="Travel Date" type="date" />
            <label className="md:col-span-2 block">
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                Message *
              </span>
              <textarea
                name="message"
                rows={5}
                className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30"
              />
              {errors.message && (
                <span className="text-xs text-destructive mt-1">{errors.message}</span>
              )}
            </label>
            <div className="md:col-span-2 flex items-center justify-between gap-4">
              {sent && (
                <p className="text-sm text-accent">
                  Thanks! Your enquiry has been received — we'll reply within 24 hours.
                </p>
              )}
              <button className="btn-primary ml-auto">Send Enquiry</button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function InfoCard({
  Icon,
  title,
  lines,
}: {
  Icon: React.ComponentType<{ size?: number }>;
  title: string;
  lines: string[];
}) {
  return (
    <div className="bg-card p-5 rounded-2xl border border-border/60 flex gap-4">
      <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary grid place-items-center">
        <Icon size={18} />
      </div>
      <div>
        <div className="font-semibold text-primary">{title}</div>
        {lines.map((l) => (
          <div key={l} className="text-sm text-muted-foreground">
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  error,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        name={name}
        {...rest}
        className={`mt-1.5 w-full h-11 rounded-lg border bg-background px-3 text-sm outline-none focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30 ${error ? "border-destructive" : "border-border"}`}
      />
      {error && <span className="text-xs text-destructive mt-1">{error}</span>}
    </label>
  );
}
