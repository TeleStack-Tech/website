'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Radio, Tv, QrCode } from 'lucide-react';

const FEATURED_WORK = [
  {
    category: 'Telecom · White-Label Mobile',
    title: 'White-Label SIP Softphone for IP-PBX Dealers',
    summary:
      'Branded Android softphone built over Linphone SDK for IP-PBX dealers: locked PBX domain, 2-second QR provisioning, live BLF presence, and HMAC time-locked licensing.',
    outcome: 'Replaces Zoiper per-seat licensing',
    Icon: Radio,
    href: '/softphone',
  },
  {
    category: 'Android TV · Hardware Audio',
    title: 'Always-On Android TV SIP Terminal',
    summary:
      'D-Pad navigable TV calling interface with persistent foreground service, full-screen incoming call overlay, and custom USB/Bluetooth HAL audio routing.',
    outcome: '10-foot UI + Foreground Wakeup',
    Icon: Tv,
    href: '/work#tv-terminal',
  },
  {
    category: 'Web Tooling · Provisioning',
    title: 'Zero-Server SIP QR Provisioner',
    summary:
      'Browser-native Next.js utility encoding Asterisk/FreePBX SIP extension credentials, TLS/UDP/TCP transport, and NAT flags directly into downloadable QR PNGs.',
    outcome: '0 server credential storage',
    Icon: QrCode,
    href: '/qr-tool',
  },
];

export default function CaseStudiesPreview() {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {FEATURED_WORK.map(({ category, title, summary, outcome, Icon, href }, idx) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: idx * 0.08 }}
          whileHover={{ y: -4 }}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-brand/50 hover:shadow-xl dark:border-slate-800/90 dark:bg-[#0C1324]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wide text-brand uppercase dark:text-brand-light">
                {category}
              </span>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <Icon className="h-4 w-4" />
              </div>
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {summary}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800/80">
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              {outcome}
            </span>
            <Link
              href={href}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 transition-colors group-hover:text-brand dark:text-white dark:group-hover:text-brand-light"
            >
              Inspect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
