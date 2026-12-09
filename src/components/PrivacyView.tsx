import { ArrowLeft, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { PageView } from './Navbar';
import { MotionReveal } from './MotionReveal';

interface PrivacyViewProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenQuote: (subject?: string) => void;
}

const SECTIONS = [
  {
    title: '1. Overview & Scope',
    body: 'Global Suntech ("we", "our", "us") respects your privacy and is committed to protecting business and personal information submitted through globalzw-itech.com. This Privacy Policy explains how we handle data collected through our website, quote request forms, and direct technical inquiries in Zimbabwe and Southern Africa.',
  },
  {
    title: '2. Information We Collect',
    body: 'When you submit a quote request or contact our Harare engineering team, we collect only the details you voluntarily provide: your name, company or municipality name, telephone number, email address, project location, and technical requirements. We do not sell, rent, or trade contact lists to third parties.',
  },
  {
    title: '3. How We Use Your Information',
    body: 'Submitted details are used strictly to prepare engineering quotations, conduct photometric or PV sizing assessments, coordinate site audits from our Workington and Bluffhill offices, respond to tender inquiries, and provide after-sales warranty support.',
  },
  {
    title: '4. Third-Party Services & Embedded Maps',
    body: 'Our office location map uses OpenStreetMap map tiles, and clicking our WhatsApp or direct email/telephone links opens your chosen messaging, mail, or phone client. Those external services operate under their own respective privacy policies once you interact with them.',
  },
  {
    title: '5. Data Security & Retention',
    body: 'We maintain technical and administrative safeguards to protect project correspondence and tender specifications. Inquiry records are retained only as long as necessary to fulfill project communications, statutory business obligations, or active warranty servicing.',
  },
  {
    title: '6. Your Rights & Privacy Contact',
    body: 'You may request access to, correction of, or deletion of your inquiry contact details at any time by emailing sales@globalsuntech-zw.com or contacting our Harare offices directly.',
  },
];

export function PrivacyView({ onNavigate, onOpenQuote }: PrivacyViewProps) {
  return (
    <div className="bg-white min-h-[70vh] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <MotionReveal>
          <div className="border-b border-slate-200 pb-8 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C43] hover:text-[#0D7354] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#55575A]">
              <ShieldCheck className="w-4 h-4 text-[#0A5C43]" />
              <span>Legal &amp; Data Protection</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A5C43]">
              Privacy Policy
            </h1>
            <p className="text-sm text-slate-500">
              Effective Date: December 2026 · Global Suntech (Harare, Zimbabwe)
            </p>
          </div>
        </MotionReveal>

        <div className="space-y-6">
          {SECTIONS.map((section) => (
            <section
              key={section.title}
              className="rounded-xl border border-slate-200 bg-[#F4F7F6]/60 p-6 space-y-2"
            >
              <h2 className="font-display text-lg font-bold text-[#0A5C43]">
                {section.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#062E22] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 text-sm">
            <h2 className="font-display text-lg font-bold text-white">
              Privacy &amp; Data Inquiries
            </h2>
            <p className="flex items-center gap-2 text-slate-200">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
              <span>63 Douglas Road, Workington &amp; Faber Road, Bluffhill, Harare</span>
            </p>
            <p className="flex items-center gap-2 text-slate-200">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <a href="mailto:sales@globalsuntech-zw.com" className="hover:underline">
                sales@globalsuntech-zw.com
              </a>
              <span aria-hidden="true">·</span>
              <Phone className="w-4 h-4 text-slate-400 shrink-0" />
              <a href="tel:+263712421953" className="hover:underline tabular-nums">
                +263 712 421 953
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote('General / Privacy Inquiry')}
            className="rounded-md bg-white px-5 py-2.5 text-sm font-bold text-[#0A5C43] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact Engineering Desk
          </button>
        </div>
      </div>
    </div>
  );
}
