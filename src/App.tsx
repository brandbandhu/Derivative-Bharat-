import { useEffect, useState } from "react";

import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import About from "@/routes/about";
import Contact from "@/routes/contact";
import Destinations from "@/routes/destinations";
import Gallery from "@/routes/gallery";
import GroupTours from "@/routes/group-tours";
import Home from "@/routes/index";
import PackageDetail from "@/routes/package-detail";
import Packages from "@/routes/packages";

const routes: Record<string, React.ComponentType> = {
  "/": Home,
  "/about": About,
  "/destinations": Destinations,
  "/group-tours": GroupTours,
  "/packages": Packages,
  "/gallery": Gallery,
  "/contact": Contact,
};

function getPath() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

export default function App() {
  const [path, setPath] = useState(getPath);
  const packageSlug = path.startsWith("/packages/") ? path.replace("/packages/", "") : "";
  const Page = packageSlug ? null : (routes[path] ?? NotFound);

  useEffect(() => {
    const onRouteChange = () => {
      setPath(getPath());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("popstate", onRouteChange);
    window.addEventListener("app:navigate", onRouteChange);
    return () => {
      window.removeEventListener("popstate", onRouteChange);
      window.removeEventListener("app:navigate", onRouteChange);
    };
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {packageSlug ? <PackageDetail slug={packageSlug} /> : <Page />}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pt-24">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page seems lost in history. Let's get you back.
        </p>
        <a href="/" className="btn-primary mt-6">
          Return Home
        </a>
      </div>
    </div>
  );
}
