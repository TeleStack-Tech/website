import Link from 'next/link';
import { Mail, Globe, ShieldCheck, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 transition-colors dark:border-slate-800/80 dark:bg-[#050811] dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/favicon.svg"
                alt="TeleStack Technologies"
                className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700/70"
              />
              <div>
                <p className="text-base font-bold text-slate-950 dark:text-white">
                  TeleStack Technologies
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Full-Stack Software, Telecom &amp; Embedded Engineering Studio
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Engineering production systems from bare-metal embedded firmware
              and native Android / iOS apps to cloud-native SaaS platforms and
              white-label VoIP softphones.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-brand dark:text-brand-light" />
              <span>Govt. of India MSME Reg: UDYAM-TN-16-0026610</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              Engineering
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services#cross-platform" className="hover:text-brand dark:hover:text-white">
                  Flutter, KMP &amp; Mobile
                </Link>
              </li>
              <li>
                <Link href="/services#cloud-baas" className="hover:text-brand dark:hover:text-white">
                  GCP, AWS, Azure &amp; BaaS
                </Link>
              </li>
              <li>
                <Link href="/services#ai-bots" className="hover:text-brand dark:hover:text-white">
                  AI, WhatsApp &amp; Telegram Bots
                </Link>
              </li>
              <li>
                <Link href="/services#crm-chatwoot" className="hover:text-brand dark:hover:text-white">
                  Chatwoot, CRM &amp; CMS
                </Link>
              </li>
              <li>
                <Link href="/services#realtime-voip" className="hover:text-brand dark:hover:text-white">
                  Real-Time &amp; VoIP / SIP
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              Products &amp; Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/softphone" className="hover:text-brand dark:hover:text-white">
                  White-Label Softphone
                </Link>
              </li>
              <li>
                <Link href="/qr-tool" className="font-medium text-brand hover:underline dark:text-brand-light">
                  QR Provisioning Tool
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-brand dark:hover:text-white">
                  Solutions by Industry
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-brand dark:hover:text-white">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand dark:hover:text-white">
                  About TeleStack
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand dark:hover:text-white">
                  Project Estimator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:aravinth@telestacktech.com"
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-brand dark:text-slate-300 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand dark:text-brand-light" />
                  aravinth@telestacktech.com
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    'Hi TeleStack Technologies, I would like to discuss a software / VoIP project.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://telestacktech.com"
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-brand dark:text-slate-300 dark:hover:text-white"
                >
                  <Globe className="h-4 w-4 text-brand dark:text-brand-light" />
                  telestacktech.com
                </a>
              </li>
              <li className="text-xs leading-relaxed text-slate-500">
                Tamil Nadu, India &middot; Serving India, US, EU &amp; APAC.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800/80 sm:flex-row sm:items-center">
          <p>
            &copy; {year} TeleStack Technologies (UDYAM-TN-16-0026610). All rights
            reserved.
          </p>
          <p>Software, Cloud, AI &amp; Telecom Engineering</p>
        </div>
      </div>
    </footer>
  );
}
