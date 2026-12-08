import { motion } from 'motion/react';

const WHATSAPP_NUMBER = '263712421953';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello Global Suntech, I would like to inquire about street solar lights, solar traffic robots, or solar tower lights.'
);

export function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Global Suntech on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-white p-3.5 sm:px-4 sm:py-3 shadow-[0_8px_24px_rgba(15,23,42,0.28)] border border-white/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C43] focus-visible:ring-offset-2"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 shrink-0 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.615 4.652 1.784 6.678L2.56 29.333l6.827-1.855A13.275 13.275 0 0 0 16.002 29.333C23.364 29.333 29.334 23.36 29.334 16S23.364 2.667 16.002 2.667zm0 24.442c-2.226 0-4.405-.598-6.303-1.727l-.452-.268-4.051 1.1 1.113-3.95-.294-.468a11.06 11.06 0 0 1-1.694-5.799c0-6.113 4.974-11.086 11.086-11.086 6.111 0 11.085 4.973 11.085 11.086 0 6.112-4.974 11.086-11.085 11.086zm6.08-8.303c-.333-.167-1.971-.973-2.276-1.084-.306-.111-.528-.167-.75.167-.223.333-.861 1.084-1.056 1.306-.194.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.654-.991-.884-1.66-1.976-1.855-2.309-.194-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.27-.649-.545-.562-.75-.572l-.639-.011c-.222 0-.583.083-.889.417-.306.333-1.167 1.14-1.167 2.779s1.195 3.223 1.362 3.445c.167.222 2.352 3.591 5.698 5.035.796.344 1.417.549 1.901.703.799.254 1.526.218 2.1.132.64-.096 1.971-.806 2.249-1.584.278-.778.278-1.445.194-1.584-.083-.139-.305-.222-.639-.389z" />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
