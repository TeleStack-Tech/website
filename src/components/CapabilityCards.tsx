'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Layers,
  Smartphone,
  Globe,
  Cloud,
  Bot,
  MessageSquareMore,
  Radio,
  Cpu,
  Check,
  ArrowUpRight,
} from 'lucide-react';

interface CapabilityItem {
  slug: string;
  category: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  Icon: typeof Smartphone;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    slug: 'cross-platform',
    category: 'Cross-Platform',
    title: 'Flutter & Kotlin Multiplatform',
    summary:
      'Single-codebase mobile, web, and desktop apps using Flutter and KMP shared business logic with native OS performance.',
    highlights: [
      'Shared networking, auth & offline DB',
      'iOS, Android & Desktop targets',
    ],
    stack: ['Flutter', 'KMP', 'Dart', 'Compose MP'],
    Icon: Layers,
  },
  {
    slug: 'android',
    category: 'Native Mobile & TV',
    title: 'Android, Android TV & iOS',
    summary:
      'Native Kotlin and SwiftUI apps with foreground services, CallKit / PushKit wakeups, D-Pad TV navigation, and hardware audio routing.',
    highlights: [
      'Always-on services & CallKit UI',
      'Play Console & App Store release',
    ],
    stack: ['Kotlin', 'SwiftUI', 'Android TV', 'CallKit'],
    Icon: Smartphone,
  },
  {
    slug: 'cloud-baas',
    category: 'Cloud & BaaS',
    title: 'GCP, AWS, Azure & BaaS',
    summary:
      'Scalable cloud backends, edge workers, and rapid BaaS architectures built across GCP, AWS, Azure, Cloudflare, Firebase, Supabase & Appwrite.',
    highlights: [
      'Firebase, Supabase & Appwrite',
      'Cloudflare Workers, R2 & Zero Trust',
    ],
    stack: ['GCP / AWS / Azure', 'Cloudflare', 'Firebase', 'Supabase'],
    Icon: Cloud,
  },
  {
    slug: 'web',
    category: 'Web & CMS',
    title: 'Next.js Web SaaS & CMS',
    summary:
      'Multi-tenant portals, admin dashboards, headless CMS websites, and high-conversion web apps with PostgreSQL & REST/GraphQL APIs.',
    highlights: [
      'Multi-tenant RBAC & Stripe billing',
      'Custom & Headless CMS workflows',
    ],
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Headless CMS'],
    Icon: Globe,
  },
  {
    slug: 'ai-bots',
    category: 'AI & Messaging Bots',
    title: 'AI, WhatsApp & Telegram Bots',
    summary:
      'Automated customer support, lead qualification, booking, and order-status bots built on WhatsApp Business API, Telegram & LLM/RAG pipelines.',
    highlights: [
      'WhatsApp Cloud API & Telegram',
      'Context-aware LLM / RAG agents',
    ],
    stack: ['WhatsApp API', 'Telegram Bot', 'LLM / RAG', 'Webhooks'],
    Icon: Bot,
  },
  {
    slug: 'crm-chatwoot',
    category: 'CRM & Support',
    title: 'Chatwoot, CRM & ERP Systems',
    summary:
      'Unified customer communication desks combining Chatwoot, custom CRMs, Zoho/Odoo connectors, and automated agent ticketing flows.',
    highlights: [
      'Self-hosted Chatwoot deployment',
      'Bi-directional CRM / ERP sync',
    ],
    stack: ['Chatwoot', 'Zoho / Odoo', 'Custom CRM', 'REST Sync'],
    Icon: MessageSquareMore,
  },
  {
    slug: 'realtime-voip',
    category: 'Real-Time & Telecom',
    title: 'Real-Time Systems & VoIP / SIP',
    summary:
      'Low-latency WebSockets, live fleet/status streams, WebRTC, and our white-label SIP softphone for Asterisk, FreePBX & Grandstream.',
    highlights: [
      'WebSockets, live telemetry & BLF',
      '2-sec QR login SIP Softphone',
    ],
    stack: ['WebSockets', 'WebRTC', 'Linphone SDK', 'Asterisk'],
    Icon: Radio,
  },
  {
    slug: 'embedded',
    category: 'Hardware & IoT',
    title: 'Embedded Systems & IoT',
    summary:
      'C/C++ microcontroller firmware, BLE audio & sensor devices, MQTT telemetry pipelines, and Embedded Linux edge hardware.',
    highlights: [
      'ESP32, STM32 & FreeRTOS',
      'BLE, MQTT & OTA cloud bridge',
    ],
    stack: ['C / C++', 'ESP32 / STM32', 'MQTT / BLE', 'Linux Edge'],
    Icon: Cpu,
  },
];

export default function CapabilityCards() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {CAPABILITIES.map(
        ({ slug, category, title, summary, highlights, stack, Icon }, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.28, delay: index * 0.03 }}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-[#0F2764]/45 hover:shadow-md dark:border-slate-800 dark:bg-[#0C1324] dark:hover:border-brand/50"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-2 text-[#0F2764] dark:border-slate-700 dark:bg-slate-900 dark:text-brand-light">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {category}
                </span>
              </div>

              <h3 className="mt-4 flex items-start justify-between gap-2 text-base font-bold tracking-tight text-[#0F2764] dark:text-white">
                <span>{title}</span>
                <Link
                  href={`/services#${slug}`}
                  aria-label={`Explore ${title}`}
                  className="mt-0.5 shrink-0 text-slate-400 transition-colors group-hover:text-brand dark:group-hover:text-brand-light"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {summary}
              </p>

              <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                {highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-1.5 text-[11px] text-slate-700 dark:text-slate-300"
                  >
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-1">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ),
      )}
    </div>
  );
}
