'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/siteConfig';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="relative z-50 overflow-hidden bg-[#0F2764] text-white dark:border-b dark:border-slate-800 dark:bg-[#0A1328]"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-10 py-2 text-center text-xs sm:text-[13px]">
            <p className="font-medium text-slate-100">
              White-Label Android &amp; iOS SIP Softphone for IP-PBX Providers —
              24-Hour Branded Trial APK Available
            </p>

            <div className="flex items-center gap-3">
              <Link
                href="/softphone"
                className="inline-flex items-center gap-1 font-semibold text-sky-300 underline-offset-4 hover:underline"
              >
                View Product
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <span className="text-slate-400">|</span>
              <a
                href={buildWhatsAppUrl(
                  'Hi TeleStack Team, I would like to request a 24-hour branded trial APK of your SIP Softphone.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-300 underline-offset-4 hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Request on WhatsApp
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
