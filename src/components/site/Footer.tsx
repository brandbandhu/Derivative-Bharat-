import Link from "@/components/site/Link";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Send } from "lucide-react";
import { SITE, destinations } from "@/data/site";
import { useState } from "react";
import logo from "@/assets/logo.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="bg-[#1a0d0d] text-white/80 mt-20">
      <div className="container-x py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <img src={logo} alt={SITE.name} className="h-36 w-36 object-contain" />
            <div className="leading-tight">
              <div className="font-display text-2xl text-white">Derivative Bharat</div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-white/55">
                Heritage Tours of India
              </div>
            </div>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Curated heritage group tours across India — forts, palaces, temples, ancient cities and
            cultural landmarks, designed with care for schools, families, corporates and history
            lovers.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="w-9 h-9 rounded-full grid place-items-center border border-white/20 hover:bg-[var(--gold)] hover:text-[#1a0d0d] hover:border-transparent transition"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["/about", "About Us"],
              ["/destinations", "Destinations"],
              ["/packages", "Tour Packages"],
              ["/group-tours", "Group Tours"],
              ["/gallery", "Gallery"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-[var(--gold)] transition">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-lg mb-4">Top Destinations</h4>
          <ul className="space-y-2 text-sm">
            {destinations.slice(0, 6).map((d) => (
              <li key={d.slug}>
                <Link to="/destinations" className="hover:text-[var(--gold)]">
                  {d.name}, {d.state}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-lg mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 text-[var(--gold)]" /> {SITE.address}
            </li>
            <li className="flex gap-2">
              <Phone size={16} className="mt-0.5 text-[var(--gold)]" /> {SITE.phone}
            </li>
            <li className="flex gap-2">
              <Mail size={16} className="mt-0.5 text-[var(--gold)]" /> {SITE.email}
            </li>
          </ul>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) {
                setSent(true);
                setEmail("");
                setTimeout(() => setSent(false), 3000);
              }
            }}
            className="mt-5"
          >
            <label className="text-xs uppercase tracking-wider text-white/60">Newsletter</label>
            <div className="mt-2 flex rounded-full overflow-hidden border border-white/20 bg-white/5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none"
              />
              <button
                type="submit"
                className="px-4 bg-[var(--gold)] text-[#1a0d0d] hover:brightness-110"
              >
                <Send size={16} />
              </button>
            </div>
            {sent && <p className="mt-2 text-xs text-[var(--gold)]">Thanks! You're subscribed.</p>}
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 text-xs text-white/50 flex flex-col md:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Derivative Bharat. All rights reserved.</span>
          <span>Heritage Tours · Cultural Travel · Group Itineraries</span>
        </div>
      </div>
    </footer>
  );
}
