'use client';

import { useState, type FormEvent } from 'react';
import {
  Smartphone,
  Globe,
  Cpu,
  Radio,
  Layers,
  Cloud,
  Bot,
  MessageSquareMore,
  CheckCircle2,
  Send,
  MessageCircle,
} from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/siteConfig';

interface ScopeOption {
  id: string;
  label: string;
  subtitle: string;
  weeks: number;
  Icon: typeof Smartphone;
}

const SCOPE_OPTIONS: ScopeOption[] = [
  {
    id: 'cross-platform',
    label: 'Flutter / KMP Cross-Platform',
    subtitle: 'Shared iOS, Android & Desktop apps',
    weeks: 3,
    Icon: Layers,
  },
  {
    id: 'native-mobile',
    label: 'Native Android, TV & iOS',
    subtitle: 'Kotlin, SwiftUI, CallKit & Android TV',
    weeks: 3,
    Icon: Smartphone,
  },
  {
    id: 'cloud-baas',
    label: 'Cloud & BaaS Architecture',
    subtitle: 'GCP, AWS, Azure, Cloudflare, Firebase, Supabase, Appwrite',
    weeks: 2,
    Icon: Cloud,
  },
  {
    id: 'web-cms',
    label: 'Web App, CMS & SaaS Portal',
    subtitle: 'Next.js, Headless CMS, PostgreSQL & Stripe',
    weeks: 3,
    Icon: Globe,
  },
  {
    id: 'ai-bots',
    label: 'AI, WhatsApp & Telegram Bots',
    subtitle: 'Cloud API automation, RAG & bot workflows',
    weeks: 2,
    Icon: Bot,
  },
  {
    id: 'crm-chatwoot',
    label: 'Chatwoot, CRM & ERP Sync',
    subtitle: 'Omnichannel desk, Zoho/Odoo & custom CRM',
    weeks: 2,
    Icon: MessageSquareMore,
  },
  {
    id: 'realtime-voip',
    label: 'Real-Time Systems & VoIP / SIP',
    subtitle: 'WebSockets, WebRTC, Asterisk, White-Label SIP',
    weeks: 2,
    Icon: Radio,
  },
  {
    id: 'embedded',
    label: 'Embedded Systems & IoT',
    subtitle: 'ESP32, STM32, C/C++, BLE, MQTT & Linux',
    weeks: 5,
    Icon: Cpu,
  },
];

const ENGAGEMENT_MODELS = [
  'Fixed-Scope MVP / Product Build',
  'White-Label Rebrand & Deployment',
  'Dedicated Engineering Retainer',
];

export default function ProjectEstimator() {
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'cross-platform',
    'realtime-voip',
  ]);
  const [engagement, setEngagement] = useState<string>(ENGAGEMENT_MODELS[0]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleScope = (id: string) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedItems = SCOPE_OPTIONS.filter((opt) =>
    selectedScopes.includes(opt.id),
  );
  const totalWeeks = selectedItems.reduce((sum, item) => sum + item.weeks, 0);
  const estimatedRange =
    totalWeeks === 0
      ? 'Select 1+ platforms'
      : `${Math.max(2, Math.round(totalWeeks * 0.75))}–${totalWeeks + 1} weeks`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const scopeLabels =
      selectedItems.map((i) => i.label).join(', ') || 'General Engineering';
    const subject = encodeURIComponent(
      `[TeleStack Inquiry] ${company || name || 'New Project'} — ${scopeLabels}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Company: ${company || 'N/A'}`,
        `Reply Email: ${email}`,
        `Engagement Model: ${engagement}`,
        `Selected Platforms: ${scopeLabels}`,
        `Estimated Delivery Window: ${estimatedRange}`,
        '',
        'Project Brief:',
        notes || 'Please reach out to schedule a technical discovery call.',
      ].join('\n'),
    );

    setSubmitted(true);
    window.location.href = `mailto:aravinth@telestacktech.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Scope Selector */}
      <div className="space-y-6 lg:col-span-7">
        <div>
          <h3 className="text-lg font-bold text-slate-950 dark:text-white">
            1. Select Target Platforms &amp; Systems
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Pick one or multiple layers — we architect mobile, cloud, telecom,
            and embedded hardware together.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {SCOPE_OPTIONS.map(({ id, label, subtitle, Icon }) => {
            const active = selectedScopes.includes(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleScope(id)}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-brand bg-sky-50/70 shadow-sm shadow-brand/10 dark:bg-brand/10 dark:shadow-brand/15'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0C1324] dark:hover:border-slate-700'
                }`}
              >
                <div
                  className={`mt-0.5 rounded-lg p-2 ${
                    active
                      ? 'bg-brand text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800/80 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-950 dark:text-white">
                      {label}
                    </span>
                    {active && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand dark:text-brand-light" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            2. Preferred Engagement Model
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {ENGAGEMENT_MODELS.map((model) => {
              const active = engagement === model;
              return (
                <button
                  key={model}
                  type="button"
                  onClick={() => setEngagement(model)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'border-brand bg-sky-50 text-brand-dark dark:border-brand-light dark:bg-brand/20 dark:text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0C1324] dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  {model}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Proposal Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0D1426] dark:shadow-xl lg:col-span-5"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Estimated Engineering Window
            </p>
            <p className="mt-0.5 text-lg font-bold text-brand dark:text-brand-light">
              {estimatedRange}
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            {selectedItems.length} track{selectedItems.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="est-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Your Name *
              </label>
              <input
                id="est-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950"
              />
            </div>
            <div>
              <label
                htmlFor="est-company"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Company / Organization
              </label>
              <input
                id="est-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your Company Pvt. Ltd."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="est-email"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Work Email *
            </label>
            <input
              id="est-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950"
            />
          </div>

          <div>
            <label
              htmlFor="est-notes"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Technical Requirements / Timeline
            </label>
            <textarea
              id="est-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us about your app, hardware board, PBX setup, or target launch date..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950"
            />
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:bg-brand dark:bg-brand dark:shadow-brand/25 dark:hover:bg-brand-dark"
            >
              <Send className="h-4 w-4" />
              Email Proposal Brief
            </button>
            <a
              href={buildWhatsAppUrl(
                [
                  `Hi TeleStack Team, I'd like a quote for:`,
                  `Platforms: ${selectedItems.map((i) => i.label).join(', ') || 'General Engineering'}`,
                  `Model: ${engagement}`,
                  `Target Window: ${estimatedRange}`,
                  company ? `Company: ${company}` : '',
                  notes ? `Notes: ${notes}` : '',
                ]
                  .filter(Boolean)
                  .join('\n'),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 transition-all hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" />
              Send via WhatsApp
            </a>
          </div>

          {submitted && (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-center text-xs text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              Opening your email client to send this scope brief directly to{' '}
              <span className="font-mono">aravinth@telestacktech.com</span>.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
