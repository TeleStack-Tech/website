'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  QrCode,
  ShieldCheck,
  Smartphone,
  Cloud,
  Bot,
  Radio,
} from 'lucide-react';

const HIGHLIGHTS = [
  'Govt. of India MSME Reg: UDYAM-TN-16-0026610',
  'GCP · AWS · Azure · Cloudflare · Firebase · Supabase',
  'Flutter · KMP · Native · Real-Time Systems',
];

const QUICK_TRACKS = [
  {
    title: 'Flutter, KMP & Native Mobile (Android / iOS)',
    detail: 'Cross-platform & native Kotlin / SwiftUI / Android TV apps',
    href: '/services#cross-platform',
    Icon: Smartphone,
  },
  {
    title: 'Cloud, BaaS & Real-Time Architecture',
    detail: 'GCP, AWS, Azure, Cloudflare, Firebase, Supabase & Appwrite',
    href: '/services#cloud-baas',
    Icon: Cloud,
  },
  {
    title: 'AI Bots, Chatwoot, CRM & CMS Automation',
    detail: 'WhatsApp / Telegram bots, LLM workflows & omnichannel desks',
    href: '/services#ai-bots',
    Icon: Bot,
  },
  {
    title: 'VoIP / SIP Telecom & Embedded IoT',
    detail: 'White-label softphones, Asterisk, WebSockets, ESP32 & MQTT',
    href: '/softphone',
    Icon: Radio,
  },
];

export default function HeroSection() {
  return (
    <section className="border-b border-slate-200 bg-white transition-colors dark:border-slate-800 dark:bg-[#070B16]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#0F2764] dark:border-slate-800 dark:bg-slate-900 dark:text-brand-light"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-brand dark:text-brand-light" />
              <span>TeleStack Technologies &middot; Full-Stack Software &amp; Telecom Studio</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="mt-5 text-3xl font-extrabold tracking-tight text-[#0F2764] sm:text-5xl sm:leading-[1.12] dark:text-white"
            >
              Cloud, Cross-Platform Mobile, Real-Time, AI Bot &amp; VoIP
              Engineering
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
            >
              We build production applications across{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Flutter, Kotlin Multiplatform (KMP), Native Android / iOS, and
                Next.js
              </strong>{' '}
              powered by{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                GCP, AWS, Azure, Cloudflare, Firebase, Supabase &amp; Appwrite
              </strong>{' '}
              — alongside CRM/CMS, Chatwoot, WhatsApp &amp; Telegram AI bots,
              Embedded IoT, and our White-Label SIP Softphone.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2764] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand dark:bg-brand dark:hover:bg-brand-dark"
              >
                Request Project Quote
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/softphone"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#0F2764] hover:text-[#0F2764] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                White-Label Softphone
              </Link>

              <Link
                href="/qr-tool"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
              >
                <QrCode className="h-4 w-4 text-brand dark:text-brand-light" />
                QR Provisioner
              </Link>
            </motion.div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-6 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Structured Practice Box */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0B1222]">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/80">
                <p className="text-xs font-bold tracking-wider text-[#0F2764] uppercase dark:text-slate-200">
                  Core Engineering Practices
                </p>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {QUICK_TRACKS.map(({ title, detail, href, Icon }) => (
                  <Link
                    key={title}
                    href={href}
                    className="group flex items-start gap-3.5 px-5 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/60"
                  >
                    <div className="mt-0.5 rounded-lg border border-slate-200 bg-slate-50 p-2 text-[#0F2764] transition-colors group-hover:border-brand/40 group-hover:text-brand dark:border-slate-700 dark:bg-slate-900 dark:text-brand-light">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0F2764] dark:text-white dark:group-hover:text-brand-light">
                        {title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {detail}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F2764] dark:group-hover:text-brand-light" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
