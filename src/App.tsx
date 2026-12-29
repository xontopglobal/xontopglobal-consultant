import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { MapPin, Truck, Plane } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesBento from "./components/ServicesBento";
import ServicePackages from "./components/ServicePackages";
import BusinessSupport from "./components/BusinessSupport";
import TravelBookingHub from "./components/TravelBookingHub";
import HomepagePromotions from "./components/HomepagePromotions";
import LegalPages from "./components/LegalPages";
import ConsultationAndContact from "./components/ConsultationAndContact";
import AIChatBot from "./components/AIChatBot";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const pages: Record<string, { title: string; description: string }> = {
      "/": { title: "Xontopglobal Consultant | Digital Solutions & Business Support in Nigeria", description: "Website and app development, social media marketing, creative design, Google Business Profile support, SEO, CAC registration assistance, importation coaching and travel booking support." },
      "/services": { title: "Our Services | Xontopglobal Consultant", description: "Explore website and app development, digital marketing, SEO, CAC registration assistance, creative design, importation coaching and travel support." },
      "/pricing": { title: "Service Packages & Pricing | Xontopglobal Consultant", description: "Review service options and request a tailored quotation from Xontopglobal Consultant." },
      "/travel": { title: "Travel Desk | Xontopglobal Consultant", description: "Get assistance with flight and hotel enquiries, travel planning and visa application guidance." },
      "/business-support": { title: "Business Documentation & Corporate Identity | Xontopglobal Consultant", description: "Support with TIN and SCUML documentation, company letterhead design and professional social media business page setup." },
      "/privacy-policy": { title: "Privacy Policy | Xontopglobal Consultant", description: "Learn how Xontopglobal Consultant handles information submitted through its website and enquiry channels." },
      "/terms": { title: "Terms of Use | Xontopglobal Consultant", description: "Read the terms that apply when using the Xontopglobal Consultant website and enquiry services." },
    };
    const page = pages[pathname] ?? pages["/"];
    document.title = page.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.setAttribute("name", "description");
      document.head.appendChild(description);
    }
    description.setAttribute("content", page.description);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `https://xontopglobal-consultant.vercel.app${pathname === "/" ? "/" : pathname}`);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function SiteLayout() {
  const [chatOpen, setChatOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900 antialiased dark:bg-[#0A192F] dark:text-white">
      <Toaster position="top-right" richColors />
      <ScrollManager />
      <Navbar
        onConsult={() => navigate("/#contact")}
        onDeployGuide={() => navigate("/services")}
      />

      <div className="border-b border-emerald-200/70 bg-gradient-to-r from-slate-950 via-[#123B55] to-emerald-800 px-4 py-3 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 text-center sm:flex-row sm:flex-wrap sm:gap-4">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold">
            <Truck size={18} className="shrink-0 text-emerald-300" />
            Pickup &amp; Home Delivery Available
          </span>
          <span className="hidden text-white/50 sm:inline">|</span>
          <span className="inline-flex items-center gap-1.5 text-xs leading-5 text-white/85 sm:text-sm">
            <MapPin size={14} className="shrink-0 text-emerald-300" />
            Available across our services. Delivery charges depend on your location and order.
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-sm sm:text-sm">
            <Plane size={16} className="shrink-0" />
            International Passport Delivery
          </span>
        </div>
      </div>

      <main>
        <Routes>
          <Route path="/" element={<><Hero /><HomepagePromotions /></>} />
          <Route path="/services" element={<ServicesBento />} />
          <Route path="/pricing" element={<ServicePackages />} />
          <Route path="/travel" element={<TravelBookingHub />} />
          <Route path="/business-support" element={<BusinessSupport />} />
          <Route path="/privacy-policy" element={<LegalPages page="privacy" />} />
          <Route path="/terms" element={<LegalPages page="terms" />} />
          <Route path="*" element={<><Hero /><HomepagePromotions /></>} />
        </Routes>
      </main>

      <ConsultationAndContact />
      <AIChatBot open={chatOpen} onOpen={() => setChatOpen(true)} onClose={() => setChatOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}