import Link from "@/components/site/Link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/logo.png";
import { destinations, SITE } from "@/data/site";

type NavItem = { to: string; label: string; hasDropdown?: boolean };
const NAV: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/destinations", label: "Destinations", hasDropdown: true },
  { to: "/group-tours", label: "Group Tours" },
  { to: "/packages", label: "Packages" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const brandTextClass = scrolled ? "text-primary" : "text-white";
  const brandSubtextClass = scrolled ? "text-muted-foreground" : "text-white/75";
  const navLinkClass = scrolled
    ? "text-foreground/80 hover:text-primary"
    : "text-white/85 hover:text-white";
  const activeNavClass = scrolled ? "text-primary font-semibold" : "text-white font-semibold";
  const menuButtonClass = scrolled ? "text-primary" : "text-white";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-[0_2px_20px_-12px_rgba(122,30,30,0.3)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-32">
        <Link to="/" className="flex items-center gap-4 group">
          <img src={logo} alt={SITE.name} className="h-32 w-32 object-contain" />
          <div className="leading-tight">
            <div className={`font-display text-xl font-semibold ${brandTextClass}`}>
              Derivative Bharat
            </div>
            <div className={`text-[10px] tracking-[0.22em] uppercase ${brandSubtextClass}`}>
              Heritage Tours of India
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setDestOpen(true)}
                onMouseLeave={() => setDestOpen(false)}
              >
                <Link
                  to={item.to}
                  className={`px-4 py-2 text-sm font-medium flex items-center gap-1 ${navLinkClass}`}
                  activeProps={{ className: activeNavClass }}
                >
                  {item.label}
                  <ChevronDown size={14} />
                </Link>
                {destOpen && (
                  <div className="absolute top-full left-0 mt-1 w-[420px] grid grid-cols-2 gap-1 p-4 bg-card rounded-xl shadow-[var(--shadow-lift)] border border-border animate-slide-down">
                    {destinations.slice(0, 10).map((d) => (
                      <Link
                        key={d.slug}
                        to="/destinations"
                        className="px-3 py-2 rounded-lg text-sm hover:bg-soft hover:text-primary transition"
                      >
                        {d.name}
                        <div className="text-[11px] text-muted-foreground">{d.state}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 text-sm font-medium transition ${navLinkClass}`}
                activeProps={{ className: activeNavClass }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <Link to="/contact" className="hidden lg:inline-flex btn-primary">
          Book a Tour
        </Link>

        <button
          aria-label="Toggle menu"
          className={`lg:hidden p-2 rounded-md ${menuButtonClass}`}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-t border-border animate-slide-down">
          <div className="container-x py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-lg text-foreground hover:bg-soft hover:text-primary"
                activeProps={{ className: "text-primary bg-soft" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2">
              Book a Tour
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
