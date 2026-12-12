import type { Metadata } from 'next';
import { Mail, MessageCircle, ShieldCheck, Clock } from 'lucide-react';
import ProjectEstimator from '@/components/ProjectEstimator';
import { buildWhatsAppUrl } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Contact & Project Scope',
  description:
    'Contact TeleStack Technologies to scope your Android, iOS, Flutter/KMP, Web SaaS, Cloud/BaaS, AI Bot, Embedded IoT, or White-Label SIP Softphone project.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  const waHref = buildWhatsAppUrl(
    'Hi TeleStack Technologies, I would like to discuss a project requirement.',
  );

  return (
    <div className="bg-tech-grid py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
            Contact &amp; Project Discovery
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Let&rsquo;s Scope Your Next Engineering Build
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Select your required technology layers below or reach our engineering
            desk directly on Email or WhatsApp for rapid turnaround.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <a
            href="mailto:aravinth@telestacktech.com"
            className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-brand/50 dark:border-slate-800 dark:bg-[#0C1324]"
          >
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-2.5 text-brand dark:border-brand/30 dark:bg-brand/15 dark:text-brand-light">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                Direct Email
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-slate-950 dark:text-white">
                aravinth@telestacktech.com
              </p>
            </div>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-emerald-400 dark:border-slate-800 dark:bg-[#0C1324]"
          >
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                Fastest Response
              </p>
              <p className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                Instant WhatsApp Engineering Desk
              </p>
            </div>
          </a>

          <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0C1324]">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                Coverage &amp; Verification
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-950 dark:text-white">
                <ShieldCheck className="h-4 w-4 text-brand dark:text-brand-light" />
                UDYAM-TN-16-0026610
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <ProjectEstimator />
        </div>
      </div>
    </div>
  );
}
