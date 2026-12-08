import { useEffect, useLayoutEffect, useRef } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import GelManicure from "@/pages/services/GelManicure";
import Skincare from "@/pages/services/Skincare";
import LashLift from "@/pages/services/LashLift";
import LaserHairRemoval from "@/pages/services/LaserHairRemoval";
import G5Massage from "@/pages/services/G5Massage";
import PassiveGymnastics from "@/pages/services/PassiveGymnastics";
import LymphaticDrainage from "@/pages/services/LymphaticDrainage";
import NotFound from "@/pages/not-found";

const HOME_SCROLL_KEY = "lagom-home-scroll-y";
const HOME_SCROLL_RESTORE = "lagom-home-scroll-restore";
const SERVICES_CAROUSEL_RESTORE = "lagom-services-carousel-restore";

if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

function pathnameOf(path: string) {
  return path.split("#")[0] || "/";
}

function ScrollManager() {
  const [location] = useLocation();
  const prevLocation = useRef(pathnameOf(location));

  // Capture home scroll before the service page mounts and shortens the document
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (pathnameOf(location) !== "/") return;
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href?.startsWith("/services/")) return;
      sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY));
      sessionStorage.setItem(HOME_SCROLL_RESTORE, "1");
      sessionStorage.setItem(SERVICES_CAROUSEL_RESTORE, "1");
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [location]);

  useLayoutEffect(() => {
    const next = pathnameOf(location);
    const prev = prevLocation.current;

    const shouldRestore =
      next === "/" && sessionStorage.getItem(HOME_SCROLL_RESTORE) === "1";

    if (shouldRestore) {
      const saved = Number(sessionStorage.getItem(HOME_SCROLL_KEY) ?? "0");
      const y = Number.isFinite(saved) ? Math.max(0, saved) : 0;
      window.scrollTo(0, y);
      document.documentElement.scrollTop = y;
      document.body.scrollTop = y;
      sessionStorage.removeItem(HOME_SCROLL_RESTORE);
      prevLocation.current = next;
      return;
    }

    if (prev !== next) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    prevLocation.current = next;
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollManager />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/services/gel-manicure" component={GelManicure} />
        <Route path="/services/skincare" component={Skincare} />
        <Route path="/services/lash-lift" component={LashLift} />
        <Route path="/services/laser-hair-removal" component={LaserHairRemoval} />
        <Route path="/services/g5-massage" component={G5Massage} />
        <Route path="/services/passive-gymnastics" component={PassiveGymnastics} />
        <Route path="/services/lymphatic-drainage" component={LymphaticDrainage} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
