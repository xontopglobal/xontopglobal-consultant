import { ArrowUpRight, ShoppingBag, CarFront, Plane, Building2, FileText, BadgeCheck, Globe2, Landmark } from "lucide-react";
import { Link } from "react-router-dom";

const promotions = [
  {
    name: "Trip.com Travel",
    eyebrow: "TRAVEL BOOKING",
    title: "Book flights, hotels and cars",
    description: "Compare travel options and arrange flights, hotel stays and car rentals with Trip.com.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=85",
    href: "https://Trip.com?Allianceid=3327965&SID=15620224&trip_sub1=&trip_sub3=D22858194",
    action: "Explore Trip.com",
    icon: Plane,
    tone: "from-sky-500 to-blue-600",
  },
  {
    name: "Jumia Shopping",
    eyebrow: "SHOPPING PARTNER",
    title: "Shop online and discover great deals",
    description: "Browse products across fashion, electronics, home and more.",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200&q=85",
    href: "https://jforce.jumia.com.ng/s/gHkbkeJ",
    action: "Shop Jumia",
    icon: ShoppingBag,
    tone: "from-orange-500 to-amber-500",
  },
  {
    name: "BE FORWARD",
    eyebrow: "VEHICLE DEALS",
    title: "Find your next vehicle with BE FORWARD",
    description: "Browse vehicles and explore available stock from BE FORWARD.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85",
    href: "https://www.beforward.jp/stocklist?refer_bfs=556807&utm_source=sns&utm_medium=social&utm_term=BFS_Share&utm_content=sharelink&utm_campaign=supporters_profilepage",
    action: "View vehicle stock",
    icon: CarFront,
    tone: "from-slate-700 to-slate-900",
  },
];

export default function HomepagePromotions() {
  return (
    <section aria-labelledby="homepage-promotions-title" className="bg-[#F4F7FB] px-4 py-12 sm:px-6 lg:px-8 dark:bg-[#0A192F]">
      <div className="mx-auto max-w-7xl">
        <Link to="/business-support" className="group mb-10 block overflow-hidden rounded-3xl bg-gradient-to-r from-[#64152D] via-[#9F2745] to-[#D69B19] p-6 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em]"><Building2 size={14} /> Business documentation</span>
              <h2 className="mt-3 text-2xl font-black sm:text-3xl">Business Documentation &amp; Corporate Identity</h2>
              <p className="mt-2 text-sm leading-6 text-white/90">Explore TIN and SCUML registration support, company letterhead design, and professional social media business page setup.</p>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FFE08A] px-5 py-2.5 text-sm font-extrabold text-[#4B1024] transition group-hover:bg-white">View Business Documentation Services <ArrowUpRight size={17} /></span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold sm:grid-cols-4 md:max-w-sm">
              <span className="rounded-xl border border-white/20 bg-white/10 p-3"><BadgeCheck size={20} className="mb-2 text-[#FFE08A]" />TIN support</span>
              <span className="rounded-xl border border-white/20 bg-white/10 p-3"><Landmark size={20} className="mb-2 text-[#FFE08A]" />SCUML support</span>
              <span className="rounded-xl border border-white/20 bg-white/10 p-3"><FileText size={20} className="mb-2 text-[#FFE08A]" />Letterheads</span>
              <span className="rounded-xl border border-white/20 bg-white/10 p-3"><Globe2 size={20} className="mb-2 text-[#FFE08A]" />Social pages</span>
            </div>
          </div>
        </Link>

        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">Partner offers</p>
            <h2 id="homepage-promotions-title" className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">Explore our featured promotions</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">Discover travel, shopping and vehicle offers from our featured partners.</p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">Partner links</span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {promotions.map((item) => {
            const Icon = item.icon;
            const external = item.href.startsWith("http");
            return (
              <article key={item.name} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/5">
                <a href={item.href} target={external ? "_blank" : undefined} rel={external ? "sponsored noopener noreferrer" : undefined} className="block h-full">
                  <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img src={item.image} alt={item.name + " promotional preview"} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} />
                    <span className={`absolute left-3 top-3 rounded-full bg-gradient-to-r ${item.tone} px-3 py-1 text-[10px] font-bold tracking-wide text-white`}>{item.eyebrow}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300"><Icon size={15} /> {item.name}</div>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-cyan-300">{item.action} <ArrowUpRight size={16} /></span>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
