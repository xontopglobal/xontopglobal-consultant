import { ArrowRight, CheckCircle, Clock, MessageCircle, Sparkles } from "lucide-react";
import { CAC_PACKAGES, BRAND_NAME, WHATSAPP_LINK } from "../constants";

const packages = [
  {
    category: "Web & Digital Products",
    title: "Business Website",
    price: "₦350,000 – ₦1,200,000",
    timing: "2–4 weeks",
    description: "A professional website designed to present your business and turn visitors into enquiries.",
    includes: ["Business-focused page structure", "Responsive mobile layout", "Contact and enquiry pathway"],
  },
  {
    category: "Web & Digital Products",
    title: "E-commerce Store",
    price: "₦800,000 – ₦2,500,000",
    timing: "4–8 weeks",
    description: "An online storefront for showcasing products and receiving customer orders.",
    includes: ["Product and category setup", "Storefront design", "Order and enquiry workflow"],
    featured: true,
  },
  {
    category: "Local Visibility",
    title: "Google Business Profile",
    price: "₦50,000 – ₦120,000",
    timing: "3–10 days",
    description: "Set up and optimize your business presence on Google Search and Maps.",
    includes: ["Profile setup and optimization", "Business information and categories", "Guidance on reviews and updates"],
  },
  {
    category: "Search Growth",
    title: "SEO Monthly Support",
    price: "₦250,000 – ₦750,000 / month",
    timing: "Monthly retainer",
    description: "Ongoing search optimization to improve your website's visibility and organic reach.",
    includes: ["Technical and on-page SEO", "Keyword research and mapping", "Progress and performance reporting"],
  },
  {
    category: "Learning & Coaching",
    title: "Digital Importation Masterclass",
    price: "₦150,000 – ₦400,000",
    timing: "2–6 weeks",
    description: "Practical coaching for sourcing products from China and understanding the importation process.",
    includes: ["1688, Alibaba and Taobao sourcing", "RMB payments and supplier checks", "Shipping, clearing and product research"],
  },
  {
    category: "Printing & Branding",
    title: "Flyer Design & Printing",
    price: "Request a Quote",
    timing: "Based on quantity and turnaround",
    description: "Professional flyers for church programmes, events, promotions and business campaigns, with design and print options.",
    includes: ["Custom flyer design", "Print options based on size and paper choice", "Pickup or home delivery available"],
  },
  {
    category: "Printing & Branding",
    title: "Flex & Banner Design and Printing",
    price: "Request a Quote",
    timing: "Based on size and quantity",
    description: "Large-format flex and banner solutions for churches, events, shops, offices and outdoor promotions.",
    includes: ["Custom artwork and layout", "Material and size options", "Pickup or home delivery available"],
  },
  {
    category: "Printing & Branding",
    title: "Brochure Design & Printing",
    price: "Request a Quote",
    timing: "Based on page count and quantity",
    description: "Well-designed brochures to introduce your organization, products, services or event.",
    includes: ["Layout and content presentation", "Paper and finishing options", "Pickup or home delivery available"],
  },
  {
    category: "Printing & Branding",
    title: "ID Card Design & Production",
    price: "Request a Quote",
    timing: "Based on card type and quantity",
    description: "Custom ID cards for businesses, schools, churches, organizations, teams and events.",
    includes: ["Personalized card layout", "Print and finishing options", "Pickup or home delivery available"],
  },
  {
    category: "Printing & Branding",
    title: "Business Cards",
    price: "Request a Quote",
    timing: "Based on quantity and finish",
    description: "Professional business cards that help individuals and organizations make a strong first impression.",
    includes: ["Custom design", "Paper and finishing options", "Pickup or home delivery available"],
  },
  {
    category: "Printing & Branding",
    title: "Posters & Event Materials",
    price: "Request a Quote",
    timing: "Based on size and quantity",
    description: "Promotional posters and printed materials for church programmes, conferences, celebrations and business events.",
    includes: ["Event-focused design", "Print size and quantity options", "Pickup or home delivery available"],
  },
];

function whatsappLink(message: string) {
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}

export default function ServicePackages() {
  return (
    <section id="packages" className="scroll-mt-24 bg-[#F4F7FB] py-20 dark:bg-[#0A192F] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
            <Sparkles size={14} /> Clear service options
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Service Packages & Pricing
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
            Choose a service to get started. These guide prices help you plan your budget; your final proposal will reflect your exact goals, scope and requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((item) => (
            <article
              key={item.title}
              className={`relative flex h-full flex-col rounded-3xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-white/[0.04] ${item.featured ? "border-emerald-400 ring-2 ring-emerald-400/20 dark:border-emerald-400" : "border-slate-200 dark:border-white/10"}`}
            >
              {item.featured && (
                <span className="absolute -top-3 right-5 rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Popular choice
                </span>
              )}
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">{item.category}</p>
              <h3 className="mt-3 text-xl font-extrabold text-slate-950 dark:text-white">{item.title}</h3>
              <p className="mt-3 min-h-[3.5rem] text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
              <p className="mt-6 text-2xl font-black tracking-tight text-slate-950 dark:text-white">{item.price}</p>
              <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Clock size={14} /> {item.timing}
              </p>
              <div className="my-6 h-px bg-slate-100 dark:bg-white/10" />
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Package highlights</p>
              <ul className="mt-4 flex-1 space-y-3">
                {item.includes.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle size={17} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(`Hello ${BRAND_NAME}, I am interested in the ${item.title} package. Please guide me on the next steps.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 dark:bg-white dark:text-slate-950 dark:hover:bg-emerald-300"
              >
                Enquire about this package <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.04]">
          <div className="p-6 sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">CAC registration packages</p>
              <h3 className="mt-2 text-2xl font-extrabold text-slate-950 dark:text-white">Register your business or organization</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Select the registration type that matches your needs and contact us for the onboarding checklist.</p>
            </div>
            <div className="mt-7 grid gap-4 lg:grid-cols-3">
              {CAC_PACKAGES.map((item) => (
                <div key={item.id} className="rounded-2xl border border-slate-200 p-5 dark:border-white/10">
                  <h4 className="font-extrabold text-slate-950 dark:text-white">{item.name}</h4>
                  <p className="mt-3 text-2xl font-black text-slate-950 dark:text-white">{item.price}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{item.priceNote}</p>
                  <ul className="mt-5 space-y-2.5">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappLink(`Hello ${BRAND_NAME}, I want to enquire about CAC ${item.name} registration.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-300"
                  >
                    Enquire now <ArrowRight size={15} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl bg-gradient-to-r from-slate-950 via-[#123B55] to-emerald-800 p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <h3 className="text-xl font-extrabold sm:text-2xl">Need a service combination or a custom solution?</h3>
            <p className="mt-2 text-sm leading-6 text-white/75">Social media management, creative design, app development, travel bookings and tailored consulting are quoted according to your brief. Tell us what you want to achieve.</p>
          </div>
          <a
            href={whatsappLink(`Hello ${BRAND_NAME}, I would like a custom service quotation. Please help me.`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-100"
          >
            <MessageCircle size={17} /> Request a custom quote
          </a>
        </div>
        <p className="mt-5 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
          Prices are guide estimates, not a payment request. Confirm the final scope, delivery schedule and quotation with our team before making payment.
        </p>
      </div>
    </section>
  );
}
