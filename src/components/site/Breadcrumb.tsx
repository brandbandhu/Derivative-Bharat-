import Link from "@/components/site/Link";
import { ChevronRight } from "lucide-react";

type Props = {
  title: string;
  subtitle?: string;
  image?: string;
  crumbs?: { label: string; to?: string }[];
};

export default function Breadcrumb({ title, subtitle, image, crumbs = [] }: Props) {
  const bg =
    image ??
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80";
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={bg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-[#1a0d0d]/80" />
      </div>
      <div className="container-x text-center text-white animate-fade-up">
        <div className="ornament text-[var(--gold)] mb-4">
          <span className="text-xs tracking-[0.3em] uppercase">Heritage</span>
        </div>
        <h1 className="font-display text-4xl md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl mx-auto text-white/80">{subtitle}</p>}
        <nav className="mt-6 inline-flex items-center gap-2 text-sm text-white/80">
          <Link to="/" className="hover:text-[var(--gold)]">
            Home
          </Link>
          {crumbs.map((c, i) => (
            <span key={i} className="inline-flex items-center gap-2">
              <ChevronRight size={14} />
              {c.to ? (
                <Link to={c.to} className="hover:text-[var(--gold)]">
                  {c.label}
                </Link>
              ) : (
                <span className="text-[var(--gold)]">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
