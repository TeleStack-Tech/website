import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Globe2, Code2, Cpu, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About TeleStack Technologies',
  description:
    'Learn about TeleStack Technologies (MSME UDYAM-TN-16-0026610) — a full-stack mobile, web, embedded, and VoIP engineering studio in Tamil Nadu, India.',
  alternates: {
    canonical: '/about',
  },
};

const PRINCIPLES = [
  {
    title: 'Hardware-Aware Software',
    desc: 'We test on real phones, real Android TV boxes, real PBX servers, and real microcontrollers rather than emulators alone.',
    Icon: Cpu,
  },
  {
    title: 'Zero Vendor Lock-In',
    desc: 'For custom contracts, you receive clean Git repositories, documentation, and full app-store signing ownership.',
    Icon: Code2,
  },
  {
    title: 'Registered MSME Accountability',
    desc: 'Backed by Govt. of India Udyam registration (UDYAM-TN-16-0026610) with transparent milestones and direct engineer communication.',
    Icon: ShieldCheck,
  },
  {
    title: 'Global Remote Delivery',
    desc: 'Based in Tamil Nadu, India with flexible overlap for clients in India, North America, Europe, and APAC.',
    Icon: Globe2,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-tech-grid py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
            Company
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Building Reliable Systems From Silicon to Cloud
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            <strong className="font-semibold text-slate-950 dark:text-white">
              TeleStack Technologies
            </strong>{' '}
            is an engineering-led software studio specializing in cross-layer
            products: native Android &amp; iOS apps, Next.js SaaS platforms,
            enterprise integrations, embedded IoT firmware, and white-label VoIP
            communications.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0C1324]">
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Registered Entity
              </p>
              <p className="mt-1 text-base font-bold text-slate-950 dark:text-white">
                TeleStack Technologies
              </p>
              <p className="mt-0.5 font-mono text-xs text-brand dark:text-brand-light">
                UDYAM-TN-16-0026610
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Engineering Base
              </p>
              <p className="mt-1 text-base font-bold text-slate-950 dark:text-white">
                Tamil Nadu, India
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Serving India, US, UK, EU &amp; Middle East
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Direct Founder Desk
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-slate-950 dark:text-white">
                aravinth@telestacktech.com
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Direct architecture review on every build
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {PRINCIPLES.map(({ title, desc, Icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0C1324]"
            >
              <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50 p-3 text-brand dark:border-brand/30 dark:bg-brand/15 dark:text-brand-light">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white dark:border-slate-800 dark:bg-[#0D1426]">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Have a product roadmap or hardware integration ready?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Share your target platforms and timeline to receive an architecture
              estimate.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Start Discovery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
