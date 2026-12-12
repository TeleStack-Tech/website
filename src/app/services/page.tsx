import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Layers,
  Smartphone,
  Cloud,
  Globe,
  Bot,
  MessageSquareMore,
  Radio,
  Cpu,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Engineering Services',
  description:
    'Full-stack product engineering across Flutter, KMP, Native Android & iOS, GCP/AWS/Azure/Cloudflare, Firebase/Supabase/Appwrite, Chatwoot, CRM/CMS, AI/WhatsApp/Telegram bots, Real-Time systems & Embedded IoT.',
  alternates: {
    canonical: '/services',
  },
};

const PRACTICE_AREAS = [
  {
    id: 'cross-platform',
    badge: 'Cross-Platform',
    title: 'Flutter & Kotlin Multiplatform (KMP)',
    lead: 'Ship consistent Android, iOS, Web, and Desktop experiences faster with shared Kotlin Multiplatform business logic or Flutter UI.',
    deliverables: [
      'Flutter apps with native platform channels for hardware & audio',
      'Kotlin Multiplatform (KMP) shared domain, networking & SQLite/Room',
      'Offline-first sync queues & local caching',
      'CI/CD automated builds for Play Store & App Store',
    ],
    stack: ['Flutter', 'Dart', 'Kotlin Multiplatform', 'Compose MP'],
    Icon: Layers,
  },
  {
    id: 'android',
    badge: 'Native Mobile & TV',
    title: 'Native Android, Android TV & iOS',
    lead: 'High-reliability Kotlin & SwiftUI apps designed for phones, rugged handhelds, and TV endpoints requiring deep OS integration.',
    deliverables: [
      'Always-active Foreground Services & boot-start receivers',
      'iOS CallKit native lockscreen call UI & PushKit wakeups',
      'Android TV D-Pad navigation & USB/Bluetooth HAL audio routing',
      'Google Play Console & Apple App Store release management',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'SwiftUI', 'CallKit / PushKit'],
    Icon: Smartphone,
  },
  {
    id: 'cloud-baas',
    badge: 'Cloud & BaaS',
    title: 'GCP, AWS, Azure, Cloudflare & BaaS',
    lead: 'Production cloud infrastructure and rapid Backend-as-a-Service deployments tailored to your scale, latency, and budget.',
    deliverables: [
      'GCP Cloud Run, AWS EC2/Lambda/S3 & Azure enterprise setups',
      'Cloudflare Workers, DNS, R2 storage & Zero Trust tunnels',
      'Firebase (Auth, Firestore, FCM) & Supabase (Postgres, RLS, Realtime)',
      'Self-hosted Appwrite BaaS deployments for full data sovereignty',
    ],
    stack: ['GCP / AWS / Azure', 'Cloudflare', 'Firebase', 'Supabase / Appwrite'],
    Icon: Cloud,
  },
  {
    id: 'web',
    badge: 'Web, CMS & SaaS',
    title: 'Next.js Web Apps, Headless CMS & SaaS',
    lead: 'SEO-ready corporate portals, custom multi-tenant SaaS products, and content-managed platforms engineered for speed.',
    deliverables: [
      'Next.js App Router SSR/SSG deployed on Vercel or Cloudflare',
      'Multi-tenant role-based dashboards & subscription billing',
      'Headless CMS (Strapi, Sanity, custom admin) workflows',
      'PostgreSQL, Redis & REST/GraphQL API design',
    ],
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Headless CMS'],
    Icon: Globe,
  },
  {
    id: 'ai-bots',
    badge: 'AI & Messaging Bots',
    title: 'AI Agents, WhatsApp & Telegram Bots',
    lead: 'Automate support, lead capture, appointment booking, and order alerts directly inside the messaging apps your customers already use.',
    deliverables: [
      'WhatsApp Business Cloud API interactive & template workflows',
      'Telegram Bot API operational dashboards, alerts & command bots',
      'LLM / RAG knowledge-base assistants grounded in your company docs',
      'Human-agent handoff into Chatwoot or CRM queues',
    ],
    stack: ['WhatsApp API', 'Telegram Bots', 'LLM / RAG', 'Node / Python'],
    Icon: Bot,
  },
  {
    id: 'crm-chatwoot',
    badge: 'CRM & Support Desks',
    title: 'Chatwoot Omnichannel, CRM & ERP',
    lead: 'Unify website chat, WhatsApp, email, and voice logs inside self-hosted Chatwoot, custom CRMs, or Zoho / Odoo integrations.',
    deliverables: [
      'Custom self-hosted Chatwoot setups on GCP / AWS / Azure',
      'Bi-directional CRM & ERP sync (Zoho, Odoo, Salesforce, custom)',
      'Offline-capable HMAC licensing & customer portals',
      'Automated ticketing, SLA routing & webhook pipelines',
    ],
    stack: ['Chatwoot', 'Zoho / Odoo', 'Custom CRM', 'Webhooks & APIs'],
    Icon: MessageSquareMore,
  },
  {
    id: 'realtime-voip',
    badge: 'Real-Time & Telecom',
    title: 'Real-Time Systems, WebSockets & VoIP / SIP',
    lead: 'Low-latency real-time architectures for live location, instant dashboards, WebRTC media, and white-label IP-PBX softphones.',
    deliverables: [
      'WebSockets, SSE & Firebase/Supabase real-time state sync',
      'White-label Android + TV SIP softphones over Linphone SDK',
      '2-second QR provisioning & live BLF extension presence',
      'Asterisk, FreePBX, Grandstream & TLS/SRTP audio integration',
    ],
    stack: ['WebSockets', 'WebRTC', 'Linphone SDK', 'Asterisk / FreePBX'],
    Icon: Radio,
  },
  {
    id: 'embedded',
    badge: 'Hardware & IoT',
    title: 'Embedded Systems & IoT Firmware',
    lead: 'Firmware and hardware-to-cloud pipelines connecting ESP32/STM32 microcontrollers, BLE accessories, and Embedded Linux devices.',
    deliverables: [
      'Bare-metal & FreeRTOS firmware in C / C++',
      'BLE GATT accessories, audio peripherals & MQTT telemetry',
      'Embedded Linux kiosks, gateways & background daemons',
      'OTA updates paired with Flutter / native mobile apps',
    ],
    stack: ['C / C++', 'ESP32 / STM32', 'BLE / MQTT', 'Embedded Linux'],
    Icon: Cpu,
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-subtle-grid py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
            Services &amp; Capabilities
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F2764] sm:text-5xl dark:text-white">
            Full-Stack Product, Cloud, AI &amp; Telecom Engineering
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            From Flutter/KMP mobile apps and GCP/AWS/Azure/Firebase/Supabase
            backends to Chatwoot CRM desks, AI WhatsApp/Telegram bots, Real-Time
            WebSockets, and SIP/Embedded hardware — built cleanly under one roof.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {PRACTICE_AREAS.map(({ id, badge, title, lead, deliverables, stack, Icon }) => (
            <section
              key={id}
              id={id}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0C1324]"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-[#0F2764] dark:border-slate-700 dark:bg-slate-900 dark:text-brand-light">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                      {badge}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold text-[#0F2764] dark:text-white">
                    {title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {lead}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-6 lg:col-span-7 dark:border-slate-800/80 dark:bg-slate-900/50">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Key Engineering Deliverables
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2764] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand dark:bg-brand dark:hover:bg-brand-dark"
                    >
                      Scope {badge} Build
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi TeleStack Team, I'd like to discuss a ${title} project.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Discuss on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
