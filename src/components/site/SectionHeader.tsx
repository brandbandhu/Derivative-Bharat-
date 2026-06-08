type Props = { eyebrow?: string; title: string; subtitle?: string; center?: boolean };

export default function SectionHeader({ eyebrow, title, subtitle, center = true }: Props) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl mb-12 animate-fade-up`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="font-display text-3xl md:text-5xl mt-3 text-foreground">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground leading-relaxed">{subtitle}</p>}
    </div>
  );
}
