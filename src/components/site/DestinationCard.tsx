import Link from "@/components/site/Link";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import type { Destination } from "@/data/site";

export default function DestinationCard({ d }: { d: Destination }) {
  return (
    <article className="group bg-card rounded-2xl overflow-hidden card-lift border border-border/60">
      <div className="img-zoom aspect-[4/3] relative">
        <img src={d.image} alt={d.name} loading="lazy" className="w-full h-full object-cover" />
        <span className="absolute top-3 left-3 bg-[var(--gold)] text-[#1a0d0d] text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
          {d.category}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin size={12} /> {d.state}
        </div>
        <h3 className="font-display text-2xl mt-1 text-primary">{d.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{d.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-xs text-accent font-medium">
            <Clock size={12} /> {d.duration}
          </span>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
          >
            View Tour <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
