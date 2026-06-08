import { Quote, Star } from "lucide-react";

type T = { name: string; role: string; quote: string; avatar: string };

export default function TestimonialCard({ t }: { t: T }) {
  return (
    <figure className="bg-card rounded-2xl p-7 border border-border/60 card-lift relative">
      <Quote className="absolute top-5 right-5 text-[var(--gold)]/30" size={48} />
      <div className="flex gap-0.5 text-[var(--gold)] mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
      </div>
      <blockquote className="text-foreground/85 leading-relaxed">"{t.quote}"</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <img
          src={t.avatar}
          alt={t.name}
          loading="lazy"
          className="w-11 h-11 rounded-full object-cover ring-2 ring-[var(--gold)]/40"
        />
        <div>
          <div className="font-semibold text-primary">{t.name}</div>
          <div className="text-xs text-muted-foreground">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
