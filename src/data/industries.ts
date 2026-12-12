export interface IndustrySolution {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  challenges: string[];
  deliverables: string[];
  stack: string[];
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    slug: 'telecom-pbx',
    name: 'Telecom & IP-PBX Resellers',
    headline: 'White-Label SIP Softphones & Automated Extension Onboarding',
    summary:
      'Replace generic third-party apps with a branded Android & iOS softphone locked to your Asterisk, FreePBX, Grandstream, or Yeastar servers.',
    challenges: [
      'Clients struggle with manual SIP server, port, and codec entry',
      'Paying per-user softphone fees cuts into recurring PBX margins',
    ],
    deliverables: [
      'Custom-branded APK / Play Store build with your icon & domain lock',
      '2-second QR code login + live BLF online/busy extension roster',
      'WhatsApp / Telegram ticket bot + Chatwoot reseller support integration',
    ],
    stack: ['Linphone SDK', 'Asterisk / FreePBX', 'QR Provisioning', 'Android & iOS'],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare & Clinics',
    headline: 'Patient Portals, WhatsApp Appointment Bots & Ward Terminals',
    summary:
      'Reliable mobile, web, and bedside communication systems connecting clinics, pharmacies, diagnostics labs, and hospital stations.',
    challenges: [
      'Front desk overwhelmed with manual appointment scheduling and report follow-ups',
      'Need reliable real-time voice & alert escalation across hospital Wi-Fi',
    ],
    deliverables: [
      'Flutter / KMP patient & doctor apps backed by Firebase or Supabase',
      'WhatsApp & AI bot for automated slot booking and lab report delivery',
      'Android TV / tablet SIP nurse-call terminals + clinic CRM portal',
    ],
    stack: ['Flutter / KMP', 'Firebase / Supabase', 'WhatsApp Bot', 'SIP / CallKit'],
  },
  {
    slug: 'hospitality',
    name: 'Hotels & Hospitality',
    headline: 'In-Room Android TV Intercoms, Concierge Bots & Guest Apps',
    summary:
      'Connect guest rooms, front desk, housekeeping, and kitchen teams using Android TV boxes, staff dialers, and Chatwoot concierge messaging.',
    challenges: [
      'Proprietary room intercom phones are expensive to wire and replace',
      'Guest requests across WhatsApp, website chat, and calls get missed',
    ],
    deliverables: [
      'D-Pad navigable Android TV room SIP & service terminal',
      'WhatsApp & Chatwoot multi-agent concierge desk with AI FAQ triage',
      'Real-time housekeeping status sync across Next.js & mobile apps',
    ],
    stack: ['Android TV', 'Chatwoot', 'WhatsApp API', 'FreePBX'],
  },
  {
    slug: 'logistics',
    name: 'Logistics & Field Service',
    headline: 'Real-Time Fleet Dispatch, BLE Telemetry & Driver Apps',
    summary:
      'Real-time tracking, offline-first mobile apps, and automated dispatch bots for delivery fleets, cold-chain sensors, and field technicians.',
    challenges: [
      'Disconnected dispatch spreadsheets and delayed proof-of-delivery',
      'Field devices dropping sync on weak mobile connections',
    ],
    deliverables: [
      'Cross-platform Flutter / KMP driver apps with offline local sync',
      'Real-time WebSockets / MQTT live GPS & cold-chain sensor dashboards',
      'Telegram & WhatsApp dispatch alert bots + VoIP call escalation',
    ],
    stack: ['Flutter / KMP', 'WebSockets / MQTT', 'GCP / AWS', 'Telegram Bot'],
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing & Industrial IoT',
    headline: 'Shop-Floor Telemetry, Embedded Controllers & ERP Sync',
    summary:
      'Connect ESP32/STM32 machine sensors and Embedded Linux gateways to live cloud dashboards, Telegram downtime alerts, and factory SIP intercoms.',
    challenges: [
      'Legacy machines lack live downtime alerts or centralized logging',
      'Floor supervisors miss urgent line-stop notifications',
    ],
    deliverables: [
      'C / C++ microcontroller & MQTT gateway firmware hosted on AWS / Azure / GCP',
      'Factory TV wallboard dashboards & instant Telegram / WhatsApp stop alerts',
      'Bi-directional ERP / inventory API connectors',
    ],
    stack: ['ESP32 / STM32', 'MQTT / Linux', 'Cloudflare / AWS', 'ERP Sync'],
  },
  {
    slug: 'retail-education',
    name: 'Retail, SaaS & Multi-Branch Teams',
    headline: 'CRM, Headless CMS, Chatwoot Desks & Branch Apps',
    summary:
      'Unified customer support, AI chatbots, headless CMS storefronts, and multi-branch communication apps for retail and education groups.',
    challenges: [
      'Support inquiries scattered across WhatsApp, Telegram, Instagram & web',
      'Slow manual catalog, fee, or order updates across multiple branches',
    ],
    deliverables: [
      'Self-hosted Chatwoot inbox + AI/WhatsApp/Telegram automated support bots',
      'Next.js Headless CMS portal + Appwrite / Supabase multi-branch backend',
      'Cross-platform staff mobile apps & QR-provisioned branch SIP dialers',
    ],
    stack: ['Chatwoot', 'Appwrite / Supabase', 'Next.js CMS', 'AI Bots'],
  },
];
