import { useEffect, useState } from 'react';
import { X, CheckCircle2, Copy, Mail } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export function QuoteModal({ isOpen, initialSubject = '', onClose }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Street Solar Lights');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setDetails(`Requesting technical datasheet and pricing for: ${initialSubject}`);
      if (initialSubject.toLowerCase().includes('tower') || initialSubject.toLowerCase().includes('f3')) {
        setCategory('Solar Tower Lights & Floodlights');
      } else if (
        initialSubject.toLowerCase().includes('itc') ||
        initialSubject.toLowerCase().includes('signal') ||
        initialSubject.toLowerCase().includes('robot') ||
        initialSubject.toLowerCase().includes('e100') ||
        initialSubject.toLowerCase().includes('sw200')
      ) {
        setCategory('Solar Robots & Traffic Signals');
      } else {
        setCategory('Street Solar Lights');
      }
    }
  }, [initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const summaryText = `Global Suntech Quote Request
Name: ${name}
Organization: ${organization || 'N/A'}
Email: ${email}
Phone: ${phone}
System Category: ${category}
Project Scope: ${details}`;

  const mailtoHref = `mailto:sales@globalsuntech-zw.com?subject=${encodeURIComponent(
    `RFQ: ${category} | ${organization || name}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim() || !emailPattern.test(email.trim()) || !phone.trim()) {
      setError('Please enter your full name, a valid email address, and a contact phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard restricted in some iframes; silent fallback
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#062E22]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 id="quote-modal-title" className="text-2xl font-display font-extrabold tracking-tight text-[#0A5C43]">
              Request an Engineering Quote
            </h2>
            <p className="text-xs text-[#55575A] mt-0.5">
              Workington &amp; Bluffhill, Harare · Direct Technical Desk
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="w-10 h-10 inline-flex items-center justify-center text-slate-500 hover:text-[#0A5C43] border border-slate-200 rounded-lg transition-colors cursor-pointer"
            aria-label="Close quote form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F4F7F6] border border-[#0A5C43]/20">
                <CheckCircle2 className="w-5 h-5 text-[#0A5C43] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-[#0A5C43]">
                    Quote Specification Prepared
                  </h3>
                  <p className="text-sm text-slate-700 mt-1">
                    Send this specification directly via your mail client to{' '}
                    <span className="font-mono font-medium text-[#0A5C43]">sales@globalsuntech-zw.com</span> or copy it for tender submission.
                  </p>
                </div>
              </div>

              <pre className="p-4 rounded-xl bg-[#F4F7F6] border border-slate-200 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
                {summaryText}
              </pre>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={mailtoHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0A5C43] hover:bg-[#084A36] rounded-md transition-colors shadow-xs"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-300 text-xs font-semibold text-red-800">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-name" className="block text-sm font-semibold text-[#0A5C43] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#084A36] focus:ring-2 focus:ring-[#084A36]/15 focus:outline-none text-slate-900 rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="quote-org" className="block text-sm font-semibold text-[#0A5C43] mb-1.5">
                    Organization / Municipality
                  </label>
                  <input
                    id="quote-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="City Council / Industrial Group"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#084A36] focus:ring-2 focus:ring-[#084A36]/15 focus:outline-none text-slate-900 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-email" className="block text-sm font-semibold text-[#0A5C43] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@company.co.zw"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#084A36] focus:ring-2 focus:ring-[#084A36]/15 focus:outline-none text-slate-900 rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#0A5C43] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+263 712 ..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#084A36] focus:ring-2 focus:ring-[#084A36]/15 focus:outline-none text-slate-900 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-category" className="block text-sm font-semibold text-[#0A5C43] mb-1.5">
                  Primary Product System
                </label>
                <select
                  id="quote-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#084A36] focus:ring-2 focus:ring-[#084A36]/15 focus:outline-none text-slate-900 rounded-lg"
                >
                  <option value="Street Solar Lights">Street Solar Lights (AIO / SP / SY / SH)</option>
                  <option value="Solar Robots & Traffic Signals">Solar Robots &amp; Traffic Signal Controllers</option>
                  <option value="Solar Tower Lights & Floodlights">Solar Tower Lights &amp; F3 Floodlights</option>
                  <option value="Commercial & Utility Solar PV">Commercial &amp; Utility Solar PV Systems</option>
                </select>
              </div>

              <div>
                <label htmlFor="quote-details" className="block text-sm font-semibold text-[#0A5C43] mb-1.5">
                  Project Location, Quantity &amp; Specifications
                </label>
                <textarea
                  id="quote-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="e.g. 40 units AIO-120 solar streetlights for 8m poles, or 2 adaptive ITC-3 solar traffic junctions..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#084A36] focus:ring-2 focus:ring-[#084A36]/15 focus:outline-none text-slate-900 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 text-sm font-bold text-white bg-[#0A5C43] hover:bg-[#084A36] rounded-md transition-colors cursor-pointer shadow-xs"
              >
                Prepare Quote Specification
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
