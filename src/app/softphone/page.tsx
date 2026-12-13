import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  X,
  ArrowRight,
  QrCode,
  MessageCircle,
  Shield,
  Users,
  Smartphone,
} from 'lucide-react';
import WhiteLabelPreview from '@/components/WhiteLabelPreview';
import SoftphoneCostCompare from '@/components/SoftphoneCostCompare';
import { buildWhatsAppUrl } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'White-Label SIP Softphone',
  description:
    'Launch your own branded Android & iOS SIP softphone for Asterisk, FreePBX, Grandstream & Yeastar with 2-second QR provisioning and zero per-seat fees.',
  alternates: {
    canonical: '/softphone',
  },
};

const SOFTWARE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'TeleStack White-Label SIP Softphone',
  operatingSystem: 'Android, Android TV, iOS',
  applicationCategory: 'BusinessApplication',
  description:
    'White-label VoIP SIP softphone for Asterisk, FreePBX, Grandstream, and Yeastar IP-PBX providers featuring 2-second QR provisioning, domain locking, and live BLF presence.',
  provider: {
    '@type': 'Organization',
    name: 'TeleStack Technologies',
    url: 'https://telestacktech.com',
  },
};

const COMPARISON_ROWS = [
  {
    feature: 'Your Own App Name, Icon & Brand Colors',
    telestack: true,
    generic: false,
  },
  {
    feature: '2-Second Camera QR Extension Login',
    telestack: true,
    generic: 'Paid Add-on',
  },
  {
    feature: 'Locked to Your IP-PBX Domain (Stops Churn)',
    telestack: true,
    generic: false,
  },
  {
    feature: 'Live BLF Online / Busy Extension Status',
    telestack: true,
    generic: 'Paid Pro Tier',
  },
  {
    feature: 'Custom Speed-Dial & Auto-Answer Controls',
    telestack: true,
    generic: 'Limited',
  },
  {
    feature: 'Zero Per-Phone / Per-Seat Subscription Tax',
    telestack: true,
    generic: false,
  },
];

const HIGHLIGHTS = [
  {
    title: '2-Second QR Provisioning',
    desc: 'Generate a QR code directly from our free /qr-tool (or your billing portal). Customers scan once—no typing SIP IP, transport, or ports.',
    Icon: QrCode,
  },
  {
    title: 'Live BLF Extension Presence',
    desc: 'Real-time SIP SUBSCRIBE/NOTIFY shows which office or remote extensions are Online, Ringing, or Offline before tapping to dial.',
    Icon: Users,
  },
  {
    title: 'Built-In 24h Trial & License Lock',
    desc: 'Share evaluation APKs safely with prospects using offline-capable HMAC expiry & unlock keys linked to your server domain.',
    Icon: Shield,
  },
  {
    title: 'Mobile + Android TV Ready',
    desc: 'Responsive Jetpack Compose UI built for smartphones, tablets, and landscape TV / kiosk endpoints with always-on call handling.',
    Icon: Smartphone,
  },
];

export default function SoftphonePage() {
  const waHref = buildWhatsAppUrl(
    'Hi TeleStack Team, I would like a 24-hour branded trial APK of the White-Label SIP Softphone.',
  );

  return (
    <div className="bg-tech-grid py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SOFTWARE_SCHEMA),
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-brand-dark dark:border-brand/35 dark:bg-brand/10 dark:text-brand-light">
            Turnkey Product for IP-PBX Dealers &amp; VoIP Resellers
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Your Own Branded SIP Softphone &mdash; Without Building From Scratch
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Stop configuring generic third-party dialers like Zoiper or GS Wave
            for every client rollout. Give businesses a fast, locked,
            QR-provisioned softphone carrying{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">
              your company logo and PBX domain
            </strong>
            .
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition-colors hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              Request 24h Branded Trial APK
            </a>
            <Link
              href="/qr-tool"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <QrCode className="h-4 w-4 text-brand dark:text-brand-light" />
              Test QR Provisioner
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-brand dark:bg-brand dark:hover:bg-brand-dark"
            >
              Request Custom Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ title, desc, Icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0C1324]"
            >
              <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50 p-2.5 text-brand dark:border-brand/30 dark:bg-brand/15 dark:text-brand-light">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-bold text-slate-950 dark:text-white">
                {title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Simulator */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-10 dark:border-slate-800 dark:bg-[#090F1E]">
          <WhiteLabelPreview />
        </div>

        {/* Interactive Cost & Ownership Comparison */}
        <SoftphoneCostCompare />

        {/* Comparison Table */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            TeleStack White-Label vs. Generic Store Softphones
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0C1324]">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase dark:border-slate-800 dark:bg-slate-900/80">
                <tr>
                  <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">
                    Capability
                  </th>
                  <th className="px-6 py-4 font-bold text-brand dark:text-brand-light">
                    TeleStack White-Label
                  </th>
                  <th className="px-6 py-4 font-semibold text-slate-500 dark:text-slate-400">
                    Generic Dialers (Zoiper / Free Apps)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        Included
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                      {row.generic === false ? (
                        <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                          <X className="h-4 w-4" />
                          No
                        </span>
                      ) : (
                        row.generic
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
