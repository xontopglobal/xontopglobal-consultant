import { ArrowRight, BadgeCheck, Building2, FileText, Globe2, Landmark, MessageCircle } from "lucide-react";
import { BRAND_NAME, WHATSAPP_LINK } from "../constants";

const items = [
  { icon: BadgeCheck, title: "TIN Registration Support", text: "Guidance and assistance with Tax Identification Number registration and related business documentation.", points: ["Business details checklist", "Application guidance", "Follow-up support"] },
  { icon: Landmark, title: "SCUML Registration Support", text: "Assistance for eligible businesses with the SCUML registration process and preparation of required information.", points: ["Eligibility and document checklist", "Application preparation guidance", "Status follow-up support"] },
  { icon: FileText, title: "Company Letterhead Design", text: "A polished, branded company letterhead for official correspondence, quotations and business communication.", points: ["Logo and brand colours", "Company contact and registration details", "Editable digital document layout"] },
  { icon: Globe2, title: "Professional Social Media Business Page", text: "Set up or improve a professional business presence so customers can understand your brand and contact you easily.", points: ["Facebook business page setup or refresh", "Business description, category and contact details", "Profile and cover design guidance"] },
];

const whatsapp = (service: string) => WHATSAPP_LINK + "?text=" + encodeURIComponent("Hello " + BRAND_NAME + ", I would like to enquire about " + service + ". Please let me know the requirements and quotation.");

export default function BusinessSupport() {
  return (
    <section className="bg-[#F7F8FC] py-16 sm:py-20 dark:bg-[#0B1B33]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#64152D] via-[#9F2745] to-[#D69B19] p-7 text-white shadow-xl sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]"><Building2 size={15} /> Business documentation &amp; growth</span>
          <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">Business Support &amp; Corporate Identity Services</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/90 sm:text-base">Practical support for business documentation, official company materials and a professional online presence — all in one place.</p>
          <a href={whatsapp("business support services")} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFE08A] px-6 py-3 text-sm font-extrabold text-[#4B1024] transition hover:bg-white">Enquire on WhatsApp <ArrowRight size={17} /></a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04] sm:p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#8F1236]/10 text-[#8F1236] dark:bg-[#FFE08A]/10 dark:text-[#FFE08A]"><Icon size={24} /></span>
                <h2 className="mt-5 text-xl font-extrabold text-slate-950 dark:text-white">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
                <ul className="mt-5 space-y-2">{item.points.map((point) => <li key={point} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"><span className="mt-1 text-emerald-600">✓</span>{point}</li>)}</ul>
                <a href={whatsapp(item.title)} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#8F1236] hover:text-[#D69B19] dark:text-[#FFE08A]">Request this service <ArrowRight size={16} /></a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04] sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9F2745] dark:text-[#FFE08A]">Sample document layout</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Company Letterhead Preview</h2>
            <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white p-5 text-slate-800 shadow-inner sm:p-7">
              <div className="border-b-2 border-[#9F2745] pb-4"><p className="text-lg font-black text-[#8F1236]">[YOUR COMPANY NAME]</p><p className="mt-1 text-xs text-slate-500">[Company tagline or business description]</p></div>
              <div className="py-5 text-sm leading-7"><p className="font-semibold">[Date]</p><p className="mt-4 font-bold">[Recipient Name / Organisation]</p><p>[Recipient Address]</p><p className="mt-5 font-bold">Dear [Recipient Name],</p><p className="mt-2">[Insert your official letter subject and message here.]</p><p className="mt-5">Yours faithfully,</p><p className="mt-6 font-bold">[Authorised Signatory]</p><p>[Position / Title]</p></div>
              <div className="border-t border-[#D69B19] pt-3 text-[10px] leading-5 text-slate-500">[Business Address] · [Phone Number] · [Email Address] · [Website]<br />[RC Number] · [TIN, where applicable]</div>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">Illustrative template only. Replace bracketed text with verified company information.</p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04] sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9F2745] dark:text-[#FFE08A]">Social media page setup</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Professional Business Page Preview</h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800">
              <div className="flex h-28 items-center justify-center bg-gradient-to-r from-[#64152D] to-[#D69B19] text-sm font-bold text-white">[Business Cover Image / Brand Banner]</div>
              <div className="px-5 pb-5"><div className="-mt-7 grid h-14 w-14 place-items-center rounded-xl border-4 border-white bg-slate-100 text-xs font-black text-[#8F1236]">LOGO</div><h3 className="mt-3 text-lg font-black">[Your Business Name]</h3><p className="mt-1 text-xs text-slate-500">[Business category] · [City, Country]</p><p className="mt-3 text-sm leading-6">[Write a clear description of what your business offers, who you serve and how customers can reach you.]</p><div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold"><span className="rounded-full bg-slate-100 px-3 py-2">[Phone Number]</span><span className="rounded-full bg-slate-100 px-3 py-2">[Website / WhatsApp]</span></div><div className="mt-4 rounded-lg bg-[#1877F2] px-4 py-2.5 text-center text-sm font-bold text-white">[Contact / Message Button]</div></div>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">Placeholder preview. Final page content, images and contact links are supplied and approved by the business owner.</p>
            <a href={whatsapp("professional social media business page setup")} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#8F1236] hover:text-[#D69B19] dark:text-[#FFE08A]">Set up my business page <MessageCircle size={16} /></a>
          </div>
        </div>

        <p className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">TIN and SCUML support is subject to applicable eligibility and the relevant authority's requirements. Registration or approval is not guaranteed. Government charges, where applicable, will be confirmed before any payment.</p>
      </div>
    </section>
  );
}