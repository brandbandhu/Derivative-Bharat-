import Breadcrumb from "@/components/site/Breadcrumb";
import PackageCard from "@/components/site/PackageCard";
import { packages } from "@/data/site";
import heroTaj from "@/assets/hero-taj.jpg";

const routeMeta = {
  head: () => ({
    meta: [
      { title: "Tour Packages — Derivative Bharat" },
      {
        name: "description",
        content:
          "Heritage tour packages across India — Hampi, Jaipur, Agra-Delhi, Udaipur, Ajanta-Ellora, Varanasi, Mysore and more.",
      },
      { property: "og:title", content: "Tour Packages — Derivative Bharat" },
      {
        property: "og:description",
        content: "Curated heritage tour packages with stay, transport and expert guides.",
      },
      { property: "og:url", content: "/packages" },
    ],
    links: [{ rel: "canonical", href: "/packages" }],
  }),
};

export default function Packages() {
  return (
    <>
      <Breadcrumb
        title="Tour Packages"
        subtitle="Hand-crafted heritage itineraries with everything included — stay, transport, meals and guides."
        crumbs={[{ label: "Packages" }]}
        image={heroTaj}
      />
      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
