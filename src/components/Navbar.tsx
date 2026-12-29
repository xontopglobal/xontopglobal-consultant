import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  GithubLogo,
  List,
  Sparkle,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import {
  BRAND_NAME,
  NAV_LINKS,
  WHATSAPP_LINK,
  WHATSAPP_TEXT,
} from "../constants";

interface NavbarProps {
  onConsult: () => void;
  onDeployGuide: () => void;
}

export default function Navbar({ onConsult, onDeployGuide }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#F2C14E]/70 bg-white/95 shadow-[0_5px_24px_rgba(83,13,39,0.08)] backdrop-blur-xl dark:border-[#F2C14E]/30 dark:bg-[#160A10]/95">
      <nav className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:min-h-[88px] lg:px-8">
        <Link to="/" aria-label={BRAND_NAME} className="group flex min-w-0 items-center gap-2.5 sm:gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#B20D3A] via-[#8F1236] to-[#5C102A] text-[#FFE08A] shadow-lg shadow-[#8F1236]/25 ring-2 ring-[#F2C14E]/70 transition-transform group-hover:scale-105 sm:h-14 sm:w-14">
            <Sparkle size={27} weight="fill" />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block whitespace-nowrap text-[clamp(1.08rem,4.4vw,1.8rem)] font-black tracking-[-0.055em] text-[#68142F]">
              Xonto<span className="text-[#D99A13]">pglobal</span>
            </span>
            <span className="mt-1.5 inline-flex items-center rounded-md bg-[#68142F] px-2 py-1 text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#FFE08A] shadow-sm sm:text-[10px]">
              Consultant
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className="text-sm font-bold text-slate-700 transition hover:text-[#A20F3B] dark:text-slate-200 dark:hover:text-[#F2C14E]"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 xl:flex">
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8F1236] to-[#B20D3A] px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-[#8F1236]/20 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <WhatsappLogo size={18} weight="fill" />
            WhatsApp
          </a>
          <button
            onClick={onDeployGuide}
            className="flex items-center gap-2 rounded-full border-2 border-[#E7C45B] px-3 py-2 text-sm font-bold text-[#741630] transition hover:bg-[#FFF5D6] dark:text-[#FFE08A]"
          >
            <GithubLogo size={17} weight="bold" />
            Connect GitHub
          </button>
          <button
            onClick={onConsult}
            className="rounded-full bg-[#F2C14E] px-4 py-2.5 text-sm font-extrabold text-[#4F1025] shadow-md transition hover:-translate-y-0.5 hover:bg-[#FFD66B]"
          >
            Free Consultation
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-[#E5B93F] bg-gradient-to-br from-[#8F1236] to-[#5C102A] text-[#FFE08A] shadow-md shadow-[#8F1236]/20 transition hover:scale-[1.03] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={23} weight="bold" /> : <List size={25} weight="bold" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#E7C45B]/60 bg-white lg:hidden dark:bg-[#1A0B12]"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={close}
                  className="block rounded-xl px-3 py-3 text-sm font-bold text-[#68142F] transition hover:bg-[#FFF3D0] dark:text-white dark:hover:bg-white/10"
                >
                  {l.label}
                </Link>
              ))}
              <div className="grid grid-cols-1 gap-2 pt-3 sm:grid-cols-3">
                <a
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#8F1236] px-4 py-3 text-sm font-extrabold text-white"
                >
                  <WhatsappLogo size={18} weight="fill" /> WhatsApp
                </a>
                <button
                  onClick={() => { onConsult(); close(); }}
                  className="rounded-full bg-[#F2C14E] px-4 py-3 text-sm font-extrabold text-[#4F1025]"
                >
                  Free Consultation
                </button>
                <button
                  onClick={() => { onDeployGuide(); close(); }}
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-[#E7C45B] px-4 py-3 text-sm font-bold text-[#741630] dark:text-[#FFE08A]"
                >
                  <GithubLogo size={17} weight="bold" /> Connect GitHub
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <span className="sr-only">{BRAND_NAME}</span>
    </header>
  );
}
