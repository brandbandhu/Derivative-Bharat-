import { useMemo, useState } from "react";
import Breadcrumb from "@/components/site/Breadcrumb";
import { galleryImages, galleryCategories } from "@/data/site";
import heroVaranasi from "@/assets/hero-varanasi.jpg";
import { X } from "lucide-react";

const routeMeta = {
  head: () => ({
    meta: [
      { title: "Gallery — Derivative Bharat" },
      {
        name: "description",
        content:
          "Photographs from forts, palaces, temples, caves, heritage streets and group memories across India.",
      },
      { property: "og:title", content: "Gallery — Derivative Bharat" },
      { property: "og:description", content: "A heritage photo journey across India." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
};

export default function Gallery() {
  const [cat, setCat] = useState<string>("All");
  const [open, setOpen] = useState<string | null>(null);

  const filtered = useMemo(
    () => (cat === "All" ? galleryImages : galleryImages.filter((g) => g.cat === cat)),
    [cat],
  );

  return (
    <>
      <Breadcrumb
        title="Gallery"
        subtitle="Snapshots from monuments, walks and the people who travel with us."
        crumbs={[{ label: "Gallery" }]}
        image={heroVaranasi}
      />

      <section className="section-y">
        <div className="container-x">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {galleryCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-1.5 rounded-full text-sm border transition ${cat === c ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary hover:text-primary"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
            {filtered.map((g, i) => (
              <button
                key={i}
                onClick={() => setOpen(g.src)}
                className="img-zoom block mb-4 w-full rounded-xl overflow-hidden break-inside-avoid"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {open && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm grid place-items-center p-4 animate-fade-in"
        >
          <button
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white grid place-items-center hover:bg-white/20"
          >
            <X />
          </button>
          <img src={open} alt="" className="max-h-[88vh] max-w-[92vw] rounded-xl shadow-2xl" />
        </div>
      )}
    </>
  );
}
