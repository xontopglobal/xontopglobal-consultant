import { Link } from "react-router-dom";

export default function LegalPages({ page }: { page: "privacy" | "terms" }) {
  const isPrivacy = page === "privacy";
  return (
    <main className="min-h-[60vh] bg-[#F4F7FB] px-4 py-16 dark:bg-[#0A192F] sm:px-6 lg:px-8">
      <article className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04] sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Xontopglobal Consultant</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">{isPrivacy ? "Privacy Policy" : "Terms of Use"}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: 29 December 2026</p>
        {isPrivacy ? (
          <div className="mt-8 space-y-6 text-sm leading-7 text-slate-700 dark:text-slate-200">
            <section><h2 className="text-lg font-bold">1. About this policy</h2><p>Xontopglobal Consultant (“we”, “us” or “our”) respects your privacy. This policy explains what information may be handled when you visit this website or contact us about our services.</p></section>
            <section><h2 className="text-lg font-bold">2. Information you provide</h2><p>When you use our enquiry form, you may enter your name, email address, phone number, preferred service and message. The form prepares an enquiry and opens WhatsApp; the information is sent only if you choose to send the WhatsApp message. Please do not send passwords, payment-card details or other sensitive information through enquiry channels.</p></section>
            <section><h2 className="text-lg font-bold">3. Information stored on your device</h2><p>The travel desk may save booking enquiry details in your browser’s local storage so they remain available on that device. This feature is not a secure booking account or payment record. You can clear browser site data to remove locally stored entries.</p></section>
            <section><h2 className="text-lg font-bold">4. How information is used</h2><p>Information you choose to send may be used to respond to enquiries, prepare quotations, provide requested services, communicate about an engagement and maintain appropriate business records.</p></section>
            <section><h2 className="text-lg font-bold">5. Third-party services and links</h2><p>WhatsApp and external partner websites operate under their own privacy policies and terms. This website links to third-party travel, shopping and vehicle websites. We do not control their data practices; review their policies before submitting information to them.</p></section>
            <section><h2 className="text-lg font-bold">6. Cookies and analytics</h2><p>If analytics, advertising or other tracking technologies are added, we will update this notice to explain their purpose and available choices.</p></section>
            <section><h2 className="text-lg font-bold">7. Your choices and contact</h2><p>You may choose not to submit an enquiry. For privacy questions or requests relating to information you have sent us, contact <a className="font-semibold text-emerald-700 underline" href="mailto:xontopglobal@gmail.com">xontopglobal@gmail.com</a>.</p></section>
          </div>
        ) : (
          <div className="mt-8 space-y-6 text-sm leading-7 text-slate-700 dark:text-slate-200">
            <section><h2 className="text-lg font-bold">1. Website information</h2><p>This website provides general information about Xontopglobal Consultant’s services. Content is provided for information and enquiry purposes and may be updated without notice.</p></section>
            <section><h2 className="text-lg font-bold">2. Enquiries and quotations</h2><p>Submitting an enquiry does not create a client relationship or confirm an order. A service engagement begins only after the scope, price, timelines and applicable terms have been agreed directly with us.</p></section>
            <section><h2 className="text-lg font-bold">3. Third-party services</h2><p>External partner links, travel providers, government portals and other third-party services are operated independently. Their availability, prices, eligibility rules and terms are controlled by those providers. We do not guarantee third-party decisions, approvals, fares or stock availability.</p></section>
            <section><h2 className="text-lg font-bold">4. Government and regulated processes</h2><p>Support with CAC, TIN, SCUML, travel and visa-related processes is administrative or informational unless a specific written engagement states otherwise. Relevant authorities make their own decisions. No registration, visa, approval or outcome is guaranteed.</p></section>
            <section><h2 className="text-lg font-bold">5. Acceptable use</h2><p>You agree not to misuse this website, attempt unauthorized access, interfere with its operation or submit unlawful, misleading or harmful material through its enquiry channels.</p></section>
            <section><h2 className="text-lg font-bold">6. Accuracy and liability</h2><p>We make reasonable efforts to keep website information useful and current, but do not warrant that every item is complete, error-free or continuously available. Any service-specific responsibilities will be set out in the agreed quotation or engagement terms.</p></section>
            <section><h2 className="text-lg font-bold">7. Contact and updates</h2><p>Questions about these terms may be sent to <a className="font-semibold text-emerald-700 underline" href="mailto:xontopglobal@gmail.com">xontopglobal@gmail.com</a>. We may revise these terms by publishing an updated version on this page.</p></section>
          </div>
        )}
        <div className="mt-10 border-t border-slate-200 pt-5 dark:border-white/10"><Link to="/" className="text-sm font-bold text-emerald-700 underline dark:text-emerald-300">Return to homepage</Link></div>
      </article>
    </main>
  );
}
