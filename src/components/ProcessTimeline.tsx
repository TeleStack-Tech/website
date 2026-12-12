'use client';

import { motion } from 'framer-motion';
import { Layers, Zap, ShieldCheck, Code2 } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Architecture & Hardware Audit',
    detail:
      'We finalize API schemas, OS constraints, audio/BLE profiles, and milestone specs before development starts.',
    badge: 'Spec Blueprint',
    Icon: Layers,
  },
  {
    step: '02',
    title: 'Weekly Working Builds',
    detail:
      'Test real APKs, TestFlight builds, staging URLs, or firmware images every week so there are zero surprises.',
    badge: 'Weekly Demos',
    Icon: Zap,
  },
  {
    step: '03',
    title: 'Security & Real-Device QA',
    detail:
      'Encrypted TLS/SRTP/HTTPS transport, offline-capable HMAC licensing, and real hardware verification.',
    badge: 'Device Verified',
    Icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Store Release & Handover',
    detail:
      'Clean Git source ownership, Google Play / App Store publishing, and long-term maintenance support.',
    badge: 'Full IP Handover',
    Icon: Code2,
  },
];

export default function ProcessTimeline() {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {PROCESS_STEPS.map(({ step, title, detail, badge, Icon }, index) => (
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0C1324]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0F2764] dark:bg-slate-800 dark:text-brand-light">
                STEP {step}
              </span>
              <Icon className="h-4 w-4 text-slate-400" />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#0F2764] dark:text-white">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {detail}
            </p>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-3 dark:border-slate-800">
            <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Output:{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {badge}
              </span>
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
