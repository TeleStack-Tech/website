import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Radio,
  HeartPulse,
  Hotel,
  Truck,
  Factory,
  Store,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { INDUSTRY_SOLUTIONS } from '@/data/industries';
import { buildWhatsAppUrl } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Solutions by Industry',
  description:
    'Industry-specific software, mobile, embedded IoT, and VoIP systems for Telecom PBX resellers, Healthcare, Hospitality, Logistics, Manufacturing, and Retail.',
  alternates: {
    canonical: '/industries',
  },
};

const ICON_MAP: Record<string, typeof Radio> = {
  'telecom-pbx': Radio,
  healthcare: HeartPulse,
  hospitality: Hotel,
  logistics: Truck,
  manufacturing: Factory,
  'retail-education': Store,
};

export default function IndustriesPage() {
  return (
    <div className="bg-subtle-grid py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
            Solutions by Industry
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F2764] sm:text-5xl dark:text-white">
            Engineered for How Your Industry Operates
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Explore real deployment architectures combining native Android / iOS
            apps, SIP communications, custom web portals, and embedded hardware.
          </p>
        </div>

        {/* Quick Jump Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {INDUSTRY_SOLUTIONS.map((ind) => (
            <a
              key={ind.slug}
              href={`#${ind.slug}`}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2764] hover:text-[#0F2764] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-brand-light dark:hover:text-white"
            >
              {ind.name}
            </a>
          ))}
        </div>

        <div className="mt-12 space-y-8">
          {INDUSTRY_SOLUTIONS.map((ind) => {
            const Icon = ICON_MAP[ind.slug] ?? Radio;
            return (
              <section
                key={ind.slug}
                id={ind.slug}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0C1324]"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0F2764] dark:border-slate-700 dark:bg-slate-900 dark:text-brand-light">
                      <Icon className="h-4 w-4" />
                      <span>{ind.name}</span>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold text-[#0F2764] dark:text-white">
                      {ind.headline}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {ind.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {ind.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-6 rounded-xl border border-slate-100 bg-slate-50/70 p-6 sm:grid-cols-2 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/50">
                    <div>
                      <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Common Operational Challenges
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {ind.challenges.map((ch) => (
                          <li
                            key={ch}
                            className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                          >
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        What TeleStack Delivers
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {ind.deliverables.map((del) => (
                          <li
                            key={del}
                            className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 sm:col-span-2 dark:border-slate-800">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2764] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand dark:bg-brand"
                      >
                        Request Architecture Plan
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(
                          `Hi TeleStack Team, I'd like to discuss a ${ind.name} solution.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
