import { ArrowUpRight, Plane, ShoppingBag, Smartphone, CarFront } from "lucide-react";

const promotions = [
  {
    name: "Trip.com Airport Transfers",
    eyebrow: "AIRPORT TRANSFERS",
    title: "Arrange a smooth airport pickup",
    description: "Explore convenient airport transfer options for your arrival and family travel.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=85",
    href: "https://Trip.com?Allianceid=3327965&SID=15620224&trip_sub1=&trip_sub3=D22858194",
    action: "Book airport transfer",
    icon: Plane,
    tone: "from-blue-600 to-indigo-600",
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
    name: "Airalo",
    eyebrow: "TRAVEL CONNECTIVITY",
    title: "Stay connected with an Airalo eSIM",
    description: "Explore digital SIM options for international travel.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=85",
    href: "https://www.airalo.com/",
    action: "Explore eSIMs",
    icon: Smartphone,
    tone: "from-orange-500 to-red-500",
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
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">Partner offers</p>
            <h2 id="homepage-promotions-title" className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">Explore our featured promotions</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">Discover shopping, airport transfers, travel connectivity and vehicle offers in one place.</p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">Partner links</span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
        <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">Jumia, Trip.com and BE FORWARD cards use the affiliate/referral links supplied. Airalo will be connected when its affiliate URL is available.</p>
      </div>
    </section>
  );
}
