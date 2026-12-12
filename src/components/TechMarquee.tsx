'use client';

const ECOSYSTEM_STRIP = [
  { name: 'GCP · AWS · Azure', tone: 'text-[#0F2764] dark:text-sky-300' },
  { name: 'Firebase · Supabase · Appwrite', tone: 'text-amber-700 dark:text-amber-300' },
  { name: 'Cloudflare Workers & Edge', tone: 'text-orange-600 dark:text-orange-400' },
  { name: 'Flutter & Kotlin Multiplatform', tone: 'text-sky-700 dark:text-sky-400' },
  { name: 'Chatwoot · CRM · Headless CMS', tone: 'text-[#0F2764] dark:text-indigo-300' },
  { name: 'AI, WhatsApp & Telegram Bots', tone: 'text-emerald-700 dark:text-emerald-400' },
  { name: 'Real-Time WebSockets & MQTT', tone: 'text-purple-700 dark:text-purple-400' },
  { name: 'Asterisk & FreePBX SIP', tone: 'text-red-700 dark:text-rose-400' },
];

export default function TechMarquee() {
  const repeated = [...ECOSYSTEM_STRIP, ...ECOSYSTEM_STRIP];

  return (
    <section className="border-b border-slate-200 bg-white py-8 transition-colors dark:border-slate-800 dark:bg-[#070B16]">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-bold text-[#0F2764] dark:text-white">
          Full-Spectrum Engineering Capabilities
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Cloud infrastructure, real-time messaging, AI workflows, mobile apps,
          and VoIP systems built under one roof
        </p>
      </div>

      <div className="group relative mt-6 flex overflow-hidden border-y border-slate-100 bg-white py-3 dark:border-slate-800/80 dark:bg-[#0B1222]">
        <div className="animate-marquee-slow flex w-max shrink-0 items-center">
          {repeated.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex shrink-0 items-center border-r border-slate-200/80 px-8 py-1.5 dark:border-slate-800"
            >
              <span
                className={`text-xs font-bold tracking-wide whitespace-nowrap sm:text-sm ${item.tone}`}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
