import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { OfficeLocationMap } from './OfficeLocationMap';
import { MotionReveal } from './MotionReveal';

interface ContactViewProps {
  onOpenQuote: (subject?: string) => void;
}

export function ContactView({ onOpenQuote }: ContactViewProps) {
  return (
    <div className="bg-white min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <MotionReveal>
          <div className="border-b border-slate-200 pb-8 space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#55575A] tracking-wide">
              Get In Touch
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0A5C43]">
              Harare Engineering &amp; Sales Offices
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Reach our technical team for street solar lighting layouts, solar traffic robot tenders, high-mast solar tower sizing, and commercial PV installations across Zimbabwe.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MotionReveal delay={0.04} className="flex">
            <div className="rounded-xl p-6 bg-[#F4F7F6] border border-slate-200 space-y-3 w-full">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A5C43] text-white">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0A5C43]">
                Workington &amp; Bluffhill
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                63 Douglas Road, Workington
                <br />
                Faber Road, Bluffhill
                <br />
                Harare, Zimbabwe
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="flex">
            <div className="rounded-xl p-6 bg-[#F4F7F6] border border-slate-200 space-y-3 w-full">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A5C43] text-white">
                <Phone className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0A5C43]">
                Direct Phone Lines
              </h2>
              <div className="space-y-1.5 text-sm text-slate-700 tabular-nums">
                <p>
                  <a href="tel:+263712421953" className="hover:text-[#0A5C43] font-medium transition-colors">
                    +263 712 421 953
                  </a>
                </p>
                <p>
                  <a href="tel:+263710421953" className="hover:text-[#0A5C43] font-medium transition-colors">
                    +263 71 042 1953
                  </a>
                </p>
              </div>
              <p className="text-xs text-slate-500">Monday to Friday · 08:00 to 17:00 CAT</p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.16} className="flex">
            <div className="rounded-xl p-6 bg-[#F4F7F6] border border-slate-200 space-y-3 w-full">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A5C43] text-white">
                <Mail className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0A5C43]">
                Sales &amp; Technical Desk
              </h2>
              <div className="space-y-1.5 text-sm text-slate-700">
                <p>
                  <a
                    href="mailto:sales@globalsuntech-zw.com"
                    className="hover:text-[#0A5C43] font-medium transition-colors"
                  >
                    sales@globalsuntech-zw.com
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:technical@globalsuntech-zw.com"
                    className="hover:text-[#0A5C43] font-medium transition-colors"
                  >
                    technical@globalsuntech-zw.com
                  </a>
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuote('General Technical Inquiry')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A5C43] hover:text-[#0D7354] cursor-pointer"
                >
                  <span>Open Interactive Quote Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>

      <MotionReveal delay={0.08}>
        <OfficeLocationMap />
      </MotionReveal>
    </div>
  );
}
