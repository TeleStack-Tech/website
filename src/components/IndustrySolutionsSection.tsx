'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Radio,
  HeartPulse,
  Hotel,
  Truck,
  Factory,
  Store,
  ArrowRight,
  Check,
} from 'lucide-react';
import { INDUSTRY_SOLUTIONS } from '@/data/industries';

const ICON_MAP: Record<string, typeof Radio> = {
  'telecom-pbx': Radio,
  healthcare: HeartPulse,
  hospitality: Hotel,
  logistics: Truck,
  manufacturing: Factory,
  'retail-education': Store,
};

export default function IndustrySolutionsSection() {
  return (
    <section
      id="industries"
      className="border-b border-slate-200 bg-white py-18 py-20 transition-colors dark:border-slate-800 dark:bg-[#070B16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
              Solutions by Industry
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2764] sm:text-4xl dark:text-white">
              Tailored Software &amp; Telecom Systems for Your Sector
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Practical deployments engineered around how field teams, offices,
              hospitals, factories, and PBX providers actually operate.
            </p>
          </div>
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F2764] hover:text-brand dark:text-brand-light"
          >
            View detailed industry specs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_SOLUTIONS.map((industry, idx) => {
            const Icon = ICON_MAP[industry.slug] ?? Radio;
            return (
              <motion.div
                key={industry.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#0F2764]/40 hover:shadow-md dark:border-slate-800 dark:bg-[#0C1324] dark:hover:border-brand/50"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-[#0F2764] dark:border-slate-700 dark:bg-slate-900 dark:text-brand-light">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F2764] dark:text-white">
                      {industry.name}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {industry.headline}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {industry.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                    {industry.deliverables.slice(0, 2).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {industry.stack.slice(0, 2).join(' · ')}
                  </span>
                  <Link
                    href={`/industries#${industry.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2764] hover:text-brand dark:text-brand-light"
                  >
                    Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
