'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Do we receive full source code and Play Store / App Store ownership?',
    a: 'Yes. For custom builds and enterprise white-label buyouts, we deliver complete Git repositories, signed release keys, and publish directly under your Google Play Console and Apple Developer accounts.',
  },
  {
    q: 'How fast can you rebrand and deliver the White-Label SIP Softphone?',
    a: 'We deliver an initial 24-hour branded trial APK tailored with your logo, brand colors, and locked PBX server domain within 24–48 hours, with full production builds following shortly after your verification.',
  },
  {
    q: 'Which IP-PBX platforms work with TeleStack softphones?',
    a: 'Standard SIP RFC-3261 platforms including Asterisk, FreePBX, Issabel, VitalPBX, Grandstream UCM, Yeastar, FusionPBX / FreeSWITCH, and Kamailio over UDP, TCP, or encrypted TLS + SRTP.',
  },
  {
    q: 'Can you build hardware-to-cloud products combining Embedded IoT and Mobile/Web?',
    a: 'Yes. We regularly pair ESP32/STM32 or Embedded Linux hardware (BLE, MQTT, UART, audio DSPs) with companion Android, iOS, and Next.js operator dashboards under one unified architecture.',
  },
  {
    q: 'How do billing, GST invoicing, and international US/EU contracts work?',
    a: 'TeleStack Technologies is a registered Indian MSME (UDYAM-TN-16-0026610). We work with both Indian enterprises and international US/EU/APAC partners via milestone-based or retainer agreements.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0C1324]">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="px-6 py-4">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-1 text-left"
            >
              <span className="text-sm font-semibold text-slate-950 sm:text-base dark:text-white">
                {item.q}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-brand dark:text-brand-light' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="pt-2.5 pb-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
