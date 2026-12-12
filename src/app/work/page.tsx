import type { Metadata } from 'next';
import Link from 'next/link';
import { Radio, Tv, QrCode, ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Work & Case Studies',
  description:
    'Selected engineering deployments by TeleStack Technologies across Android Mobile, Android TV, VoIP/SIP softphones, and Next.js provisioning tooling.',
  alternates: {
    canonical: '/work',
  },
};

const CASE_STUDIES = [
  {
    id: 'whitelabel-sip',
    tag: 'VoIP & Android Softphone',
    title: 'White-Label SIP Client for IP-PBX Resellers (UV Voice & Redax)',
    problem:
      'PBX dealers were losing brand visibility and spending 15+ minutes walking each employee through manual SIP IP/port setup on generic third-party apps.',
    architecture:
      'Built a Kotlin + Jetpack Compose softphone powered by Linphone SDK with domain-locked provisioning, ZXing QR scanning, live BLF presence indicators, custom speed-dial tiles, and HMAC 24h evaluation licensing.',
    outcomes: [
      '2-second camera QR login eliminates support setup calls',
      '100% branded splash, colors, and Play Store package name',
      'Live Online / Busy / Offline extension roster over SIP SUBSCRIBE',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Linphone SDK', 'CameraX / ZXing', 'HMAC Auth'],
    Icon: Radio,
    cta: { label: 'Explore Softphone Product', href: '/softphone' },
  },
  {
    id: 'tv-terminal',
    tag: 'Android TV & Hardware Audio',
    title: 'Always-On Android TV SIP Calling Terminal',
    problem:
      'Standard Android mobile softphones fail on Android TV boxes due to missing D-Pad focus order, killed background services, and media-only Bluetooth hardware.',
    architecture:
      'Engineered landscape-first Navigation Rail UI, persistent Foreground Call Service with full-screen incoming call wakeup overlay, hold/resume state recovery, and hardware USB UAC / Bluetooth diagnostic audio routing.',
    outcomes: [
      'Full remote D-Pad navigation across dialer, contacts & settings',
      'Reliable background incoming call screen without concurrent ringtone bugs',
      'Tested on Amlogic / TX20 Pro Android TV hardware',
    ],
    stack: ['Android TV', 'Foreground Service', 'AudioManager', 'Material 3'],
    Icon: Tv,
    cta: { label: 'Discuss Android TV Build', href: '/contact' },
  },
  {
    id: 'qr-provisioner',
    tag: 'Next.js Web Utility',
    title: 'Zero-Server SIP QR Provisioning Engine',
    problem:
      'Telecom admins needed an instant, secure way to hand SIP credentials to field staff without exposing extension passwords on third-party servers.',
    architecture:
      'Engineered a 100% browser-side Next.js + TypeScript tool encoding display name, extension, PBX host, secret, transport (UDP/TCP/TLS), and NAT parameters directly into PNG QR assets.',
    outcomes: [
      'Zero passwords transmitted over network APIs',
      'Automatic UDP/TCP (5060) vs. TLS (5061) port switching',
      'Compatible out-of-the-box with TeleStack softphones',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Canvas QR Encoding', 'Tailwind CSS'],
    Icon: QrCode,
    cta: { label: 'Launch QR Provisioner', href: '/qr-tool' },
  },
];

export default function WorkPage() {
  return (
    <div className="bg-tech-grid py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
            Selected Work
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Production Systems Engineered to Ship
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            A closer look at how TeleStack Technologies solves real hardware,
            telecom, mobile, and web engineering constraints.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {CASE_STUDIES.map(
            ({ id, tag, title, problem, architecture, outcomes, stack, Icon, cta }) => (
              <article
                key={id}
                id={id}
                className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0C1324]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-brand-dark dark:border-brand/30 dark:bg-brand/15 dark:text-brand-light">
                    <Icon className="h-3.5 w-3.5" />
                    {tag}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <h2 className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">
                  {title}
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Challenge
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Engineered Solution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {architecture}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center dark:border-slate-800">
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {outcomes.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={cta.href}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand dark:bg-brand dark:hover:bg-brand-dark"
                  >
                    {cta.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
