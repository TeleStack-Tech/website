'use client';

import { motion } from 'framer-motion';

interface PlatformItem {
  mark: string;
  submark: string;
  label: string;
  accent?: string;
}

const PLATFORMS: PlatformItem[] = [
  // Row 1: Cloud, Edge & BaaS
  { mark: 'Google Cloud', submark: 'GCP Compute & Run', label: 'GCP', accent: 'text-blue-700 dark:text-sky-400' },
  { mark: 'AWS', submark: 'EC2, Lambda & S3', label: 'Amazon Web Services', accent: 'text-amber-700 dark:text-amber-400' },
  { mark: 'Microsoft Azure', submark: 'Cloud & Enterprise', label: 'Azure', accent: 'text-sky-700 dark:text-sky-400' },
  { mark: 'Cloudflare', submark: 'Workers, DNS & R2', label: 'Cloudflare Edge', accent: 'text-orange-600 dark:text-orange-400' },
  { mark: 'Firebase', submark: 'Auth, Firestore & FCM', label: 'Firebase', accent: 'text-amber-600 dark:text-amber-400' },
  { mark: 'Supabase', submark: 'Postgres & Realtime', label: 'Supabase', accent: 'text-emerald-700 dark:text-emerald-400' },

  // Row 2: Open BaaS, Mobile & Web
  { mark: 'Appwrite', submark: 'Self-Hosted BaaS', label: 'Appwrite', accent: 'text-rose-600 dark:text-rose-400' },
  { mark: 'Flutter', submark: 'iOS, Android & Desktop', label: 'Flutter', accent: 'text-sky-600 dark:text-sky-400' },
  { mark: 'KMP', submark: 'Kotlin Multiplatform', label: 'Kotlin Multiplatform', accent: 'text-indigo-700 dark:text-indigo-400' },
  { mark: 'Kotlin / Swift', submark: 'Native Mobile & TV', label: 'Android & iOS', accent: 'text-[#0F2764] dark:text-slate-100' },
  { mark: 'NEXT.JS', submark: 'React & SSR Edge', label: 'Next.js 15', accent: 'text-slate-900 dark:text-white' },
  { mark: 'TypeScript', submark: 'End-to-End Typed', label: 'TypeScript', accent: 'text-blue-700 dark:text-sky-400' },

  // Row 3: Real-Time, Telecom & Embedded
  { mark: 'WebSockets', submark: 'Live Sync & Streams', label: 'Real-Time Systems', accent: 'text-purple-700 dark:text-purple-400' },
  { mark: 'WebRTC / SIP', submark: 'Voice & Video Engine', label: 'Linphone & WebRTC', accent: 'text-amber-700 dark:text-amber-400' },
  { mark: 'Asterisk', submark: 'FreePBX & IP-PBX', label: 'Asterisk / FreePBX', accent: 'text-orange-600 dark:text-orange-400' },
  { mark: 'Grandstream', submark: 'Yealink & Yeastar', label: 'SIP Hardware & PBX', accent: 'text-slate-800 dark:text-slate-100' },
  { mark: 'ESP32 / STM32', submark: 'C/C++ Firmware', label: 'Embedded Systems', accent: 'text-red-700 dark:text-red-400' },
  { mark: 'MQTT / BLE', submark: 'Embedded Linux & IoT', label: 'IoT Telemetry', accent: 'text-teal-700 dark:text-teal-400' },

  // Row 4: CRM, CMS, Support & AI Bots
  { mark: 'Chatwoot', submark: 'Omnichannel Support', label: 'Chatwoot', accent: 'text-sky-700 dark:text-sky-400' },
  { mark: 'WhatsApp API', submark: 'Automated Flows', label: 'WhatsApp Bots', accent: 'text-emerald-700 dark:text-emerald-400' },
  { mark: 'Telegram Bot', submark: 'Commands & Alerts', label: 'Telegram Bots', accent: 'text-sky-600 dark:text-sky-400' },
  { mark: 'AI Agents', submark: 'LLM, RAG & Voice', label: 'AI Automation Bots', accent: 'text-indigo-700 dark:text-indigo-400' },
  { mark: 'CRM & ERP', submark: 'Zoho, Odoo & Custom', label: 'CRM Integrations', accent: 'text-[#0F2764] dark:text-slate-200' },
  { mark: 'Headless CMS', submark: 'Strapi / Sanity / Custom', label: 'CMS Platforms', accent: 'text-slate-800 dark:text-slate-200' },
];

export default function BrandStackGrid() {
  return (
    <section className="border-b border-slate-200 bg-slate-50/70 py-16 transition-colors dark:border-slate-800 dark:bg-[#090F1E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0F2764] sm:text-3xl dark:text-white">
            Platforms, Clouds &amp; Technologies We Build With
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Production delivery across 24+ cloud, BaaS, cross-platform mobile,
            real-time telecom, CRM/CMS, AI bot, and embedded hardware stacks.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35 }}
          className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0C1324]"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {PLATFORMS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center border-r border-b border-slate-100 px-3 py-5 text-center transition-colors hover:bg-slate-50/80 dark:border-slate-800/80 dark:hover:bg-slate-900/50"
              >
                <span
                  className={`text-sm font-extrabold tracking-tight sm:text-[15px] ${
                    item.accent ?? 'text-slate-900 dark:text-white'
                  }`}
                >
                  {item.mark}
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-slate-400 dark:text-slate-500">
                  {item.submark}
                </span>
                <span className="mt-2 text-xs font-medium text-sky-700 dark:text-sky-400">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
