'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  QrCode,
  Users,
  Phone,
  PhoneCall,
  Mic,
  Volume2,
  Pause,
  Shield,
  ArrowUpRight,
} from 'lucide-react';

type ScreenTab = 'qr' | 'contacts' | 'dialer' | 'call';

interface PaletteOption {
  name: string;
  primary: string;
  accent: string;
}

const PALETTES: PaletteOption[] = [
  { name: 'TeleStack Blue', primary: '#0284C7', accent: '#38BDF8' },
  { name: 'Redax Crimson', primary: '#DC2626', accent: '#F87171' },
  { name: 'Emerald Ops', primary: '#059669', accent: '#34D399' },
  { name: 'Enterprise Indigo', primary: '#4F46E5', accent: '#818CF8' },
];

const DEMO_CONTACTS = [
  { name: 'Front Desk', ext: '101', status: 'Online' },
  { name: 'Sales Queue', ext: '104', status: 'Online' },
  { name: 'Support Tier 2', ext: '205', status: 'Busy' },
  { name: 'NOC Lead', ext: '301', status: 'Offline' },
];

export default function WhiteLabelPreview() {
  const [brandName, setBrandName] = useState('TeleStack Voice');
  const [pbxDomain, setPbxDomain] = useState('pbx.yourcompany.com');
  const [palette, setPalette] = useState<PaletteOption>(PALETTES[0]);
  const [activeTab, setActiveTab] = useState<ScreenTab>('contacts');

  const safeBrand = brandName.trim() || 'Your Brand';
  const safeDomain = pbxDomain.trim() || 'pbx.yourdomain.com';

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Customizer Controls */}
      <div className="space-y-6 lg:col-span-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0D1426] dark:shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
              Interactive Brand Simulator
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              Interactive Simulator
            </span>
          </div>

          <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
            Customize the Softphone in Real Time
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Test how our white-label Android &amp; iOS SIP client adapts to your
            telecom brand, primary color, and locked PBX server domain.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brand-name-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                App / Brand Name
              </label>
              <input
                id="brand-name-input"
                type="text"
                maxLength={24}
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Your Brand Voice"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950"
              />
            </div>

            <div>
              <label
                htmlFor="pbx-domain-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Locked SIP / PBX Domain
              </label>
              <input
                id="pbx-domain-input"
                type="text"
                maxLength={36}
                value={pbxDomain}
                onChange={(e) => setPbxDomain(e.target.value)}
                placeholder="pbx.yourdomain.com"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 outline-none transition-colors focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950"
              />
            </div>
          </div>

          <div className="mt-5">
            <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Brand Accent Theme
            </span>
            <div className="mt-2 flex flex-wrap gap-2.5">
              {PALETTES.map((item) => {
                const selected = item.name === palette.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setPalette(item)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                      selected
                        ? 'border-slate-950 bg-slate-900 text-white dark:border-white dark:bg-slate-800'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.primary }}
                    />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Inspect Mobile Screen
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(
                [
                  { id: 'qr', label: 'QR Login', Icon: QrCode },
                  { id: 'contacts', label: 'BLF Roster', Icon: Users },
                  { id: 'dialer', label: 'Dialer', Icon: Phone },
                  { id: 'call', label: 'Active Call', Icon: PhoneCall },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'border-brand bg-sky-50 text-brand-dark dark:border-brand/70 dark:bg-brand/15 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/40">
          <div className="text-sm text-slate-600 dark:text-slate-300">
            Generate compatible provisioning QR codes right in your browser.
          </div>
          <Link
            href="/qr-tool"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline dark:text-brand-light"
          >
            Open QR Provisioner
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Interactive Phone Frame */}
      <div className="flex justify-center lg:col-span-6">
        <div className="w-full max-w-[320px] rounded-[2.5rem] border-[6px] border-slate-800 bg-[#090E1A] p-3 shadow-2xl shadow-black/60">
          {/* Speaker Notch */}
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-slate-800" />

          {/* App Header */}
          <div
            className="flex items-center justify-between rounded-t-2xl px-4 py-3 text-white"
            style={{ backgroundColor: palette.primary }}
          >
            <div>
              <p className="text-sm font-bold leading-none">{safeBrand}</p>
              <p className="mt-1 font-mono text-[10px] opacity-90">
                101@{safeDomain}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              SIP Registered
            </span>
          </div>

          {/* Screen Body */}
          <div className="min-h-[340px] overflow-hidden bg-[#0E1526] p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
            {activeTab === 'qr' && (
              <div className="flex h-[308px] flex-col items-center justify-center text-center">
                <div className="rounded-2xl bg-white p-4 shadow-md">
                  <QrCode className="h-24 w-24 text-slate-900" />
                </div>
                <p className="mt-4 text-sm font-semibold text-white">
                  2-Second QR Auto-Login
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Zero manual SIP server, transport, or port setup for end
                  users. Locked to <span className="font-mono">{safeDomain}</span>.
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-[11px] text-slate-300">
                  <Shield className="h-3 w-3" style={{ color: palette.accent }} />
                  HMAC License &amp; Domain Lock
                </div>
              </div>
            )}

            {activeTab === 'contacts' && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase">
                  <span>Live BLF Presence</span>
                  <span style={{ color: palette.accent }}>Asterisk / FreePBX</span>
                </div>
                {DEMO_CONTACTS.map((c) => {
                  const dotClass =
                    c.status === 'Online'
                      ? 'bg-emerald-400'
                      : c.status === 'Busy'
                        ? 'bg-amber-400'
                        : 'bg-slate-500';
                  return (
                    <div
                      key={c.ext}
                      className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/80 px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                          style={{ backgroundColor: palette.primary }}
                        >
                          {c.ext}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">
                            {c.name}
                          </p>
                          <p className="flex items-center gap-1.5 text-[10px] text-slate-400">
                            <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
                            Ext {c.ext} &middot; {c.status}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('call')}
                        className="rounded-lg p-1.5 text-white transition-opacity hover:opacity-85"
                        style={{ backgroundColor: palette.primary }}
                        aria-label={`Call ${c.name}`}
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'dialer' && (
              <div className="flex h-[308px] flex-col justify-between">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-center">
                  <p className="font-mono text-lg font-bold tracking-wider text-white">
                    +1 (800) 555-0199
                  </p>
                  <p className="text-[10px] text-slate-400">
                    HD Opus Audio &middot; TLS/SRTP Ready
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(
                    (digit) => (
                      <div
                        key={digit}
                        className="flex h-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-sm font-semibold text-slate-200"
                      >
                        {digit}
                      </div>
                    ),
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('call')}
                  className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold text-white"
                  style={{ backgroundColor: palette.primary }}
                >
                  <Phone className="h-4 w-4" />
                  Place HD SIP Call
                </button>
              </div>
            )}

            {activeTab === 'call' && (
              <div className="flex h-[308px] flex-col items-center justify-between py-2 text-center">
                <div>
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white"
                    style={{ backgroundColor: palette.primary }}
                  >
                    HD Audio Connected &middot; 02:14
                  </span>
                  <div
                    className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white shadow-lg"
                    style={{ backgroundColor: palette.primary }}
                  >
                    FD
                  </div>
                  <p className="mt-3 text-base font-bold text-white">
                    Front Desk (101)
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    {safeDomain} &middot; Opus 48kHz
                  </p>
                </div>

                <div className="grid w-full grid-cols-3 gap-2">
                  <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900 py-2.5 text-[10px] text-slate-300">
                    <Mic className="mb-1 h-4 w-4" style={{ color: palette.accent }} />
                    Mute
                  </div>
                  <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900 py-2.5 text-[10px] text-slate-300">
                    <Pause className="mb-1 h-4 w-4" style={{ color: palette.accent }} />
                    Hold
                  </div>
                  <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900 py-2.5 text-[10px] text-slate-300">
                    <Volume2 className="mb-1 h-4 w-4" style={{ color: palette.accent }} />
                    Speaker
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('contacts')}
                  className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white hover:bg-rose-500"
                >
                  End Call
                </button>
              </div>
            )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Nav Bar */}
          <div className="flex items-center justify-around rounded-b-2xl border-t border-slate-800 bg-[#0A0F1D] py-2.5 text-[10px] text-slate-400">
            <button
              type="button"
              onClick={() => setActiveTab('contacts')}
              className="flex flex-col items-center gap-0.5 hover:text-white"
              style={activeTab === 'contacts' ? { color: palette.accent } : undefined}
            >
              <Users className="h-3.5 w-3.5" />
              Contacts
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('dialer')}
              className="flex flex-col items-center gap-0.5 hover:text-white"
              style={activeTab === 'dialer' ? { color: palette.accent } : undefined}
            >
              <Phone className="h-3.5 w-3.5" />
              Dialer
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('qr')}
              className="flex flex-col items-center gap-0.5 hover:text-white"
              style={activeTab === 'qr' ? { color: palette.accent } : undefined}
            >
              <QrCode className="h-3.5 w-3.5" />
              QR Auth
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
