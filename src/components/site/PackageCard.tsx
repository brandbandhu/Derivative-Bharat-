import Link from "@/components/site/Link";
import { Check, Clock, MapPin } from "lucide-react";
import type { Package } from "@/data/site";

export default function PackageCard({ p }: { p: Package }) {
  const detailPath = `/packages/${p.slug}`;

  return (
    <article className="bg-card rounded-2xl overflow-hidden card-lift border border-border/60 flex flex-col">
      <Link to={detailPath} className="img-zoom aspect-[16/10] relative block">
        <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-3 py-1.5 rounded-full text-xs font-semibold">
          {p.duration}
        </div>
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin size={12} /> {p.destination}
        </div>
        <Link to={detailPath} className="mt-1">
          <h3 className="font-display text-xl text-primary hover:text-accent transition">
            {p.name}
          </h3>
        </Link>
        <ul className="mt-3 space-y-1.5 text-sm text-foreground/80">
          {p.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2">
              <Check size={14} className="text-[var(--gold)] mt-0.5 shrink-0" /> {h}
            </li>
          ))}
        </ul>
        <div className="mt-5 pt-5 border-t border-border/60 flex items-end justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Starting from</div>
            <div className="font-display text-2xl text-accent">
              {p.price}
              <span className="text-xs text-muted-foreground font-sans"> /person</span>
            </div>
          </div>
          <Link to={detailPath} className="btn-primary !px-4 !py-2 text-sm">
            View Details
          </Link>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Clock size={12} /> {p.duration}
        </div>
      </div>
    </article>
  );
}
