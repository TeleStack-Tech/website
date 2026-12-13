'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, X, ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/siteConfig';

const SEAT_TIERS = [25, 50, 100, 250] as const;

type CurrencyMode = 'INR' | 'USD';

export default function SoftphoneCostCompare() {
  const [seats, setSeats] = useState<number>(100);
  const [currency, setCurrency] = useState<CurrencyMode>('INR');

  // Conservative illustrative per-seat mobile softphone licensing benchmark:
  // ~INR 800/user/year (~Rs 67/mo) or ~USD 3/user/month ($36/user/year)
  const annualPerSeatCost =
    currency === 'INR'
      ? `₹${(seats * 800).toLocaleString('en-IN')}/yr`
      : `$${(seats * 36).toLocaleString('en-US')}/yr`;

  const waHref = buildWhatsAppUrl(
    `Hi TeleStack Team, I'd like a quote for a White-Label SIP Softphone (${seats}+ extensions, zero per-seat fees).`,
  );

  return (
    <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0B1222]">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end dark:border-slate-800">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
            Reseller Cost &amp; Ownership Comparison
          </span>
          <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#0F2764] sm:text-2xl dark:text-white">
            Why IP-PBX Providers Switch From Per-Seat Dialers
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Compare recurring per-device softphone licensing (e.g., Zoiper Pro /
            Bria) against owning your own flat-fee white-label client.
          </p>
        </div>

        {/* Controls: Seat Count + Currency */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
            {SEAT_TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSeats(tier)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  seats === tier
                    ? 'bg-[#0F2764] text-white dark:bg-brand'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {tier} Phones
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
            {(['INR', 'USD'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setCurrency(mode)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  currency === mode
                    ? 'bg-slate-900 text-white dark:bg-slate-700'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {mode === 'INR' ? '₹ INR' : '$ USD'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Per-Seat Paid Dialers */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C1324]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                Per-Seat Paid Softphones
              </h4>
              <span className="rounded bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                Zoiper Pro / Bria / Store Apps
              </span>
            </div>

            <div className="mt-4 rounded-lg border border-rose-200/80 bg-rose-50/70 p-4 dark:border-rose-500/25 dark:bg-rose-500/10">
              <p className="text-xs font-medium text-rose-800 dark:text-rose-300">
                Estimated recurring cost for {seats} mobile extensions*
              </p>
              <p className="mt-1 text-2xl font-extrabold text-rose-700 dark:text-rose-400">
                ~{annualPerSeatCost}
              </p>
              <p className="mt-1 text-[11px] text-rose-700/80 dark:text-rose-300/80">
                Grows every time your client adds staff or replaces a phone.
              </p>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <span>Per-device or recurring monthly/annual per-user fees</span>
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <span>Displays third-party app branding instead of yours</span>
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <span>Unlocked server field — customers can switch providers</span>
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <span>QR provisioning &amp; BLF often locked behind paid tiers</span>
              </li>
            </ul>
          </div>

          <p className="mt-5 border-t border-slate-100 pt-3 text-[11px] text-slate-400 dark:border-slate-800">
            *Illustrative estimate based on standard commercial per-user VoIP
            softphone tiers ({currency === 'INR' ? '₹800/user/yr' : '$3/user/mo'}).
          </p>
        </div>

        {/* TeleStack White-Label */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-[#0F2764] bg-white p-6 shadow-sm dark:border-brand dark:bg-[#0C1324]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-base font-bold text-[#0F2764] dark:text-white">
                TeleStack White-Label Softphone
              </h4>
              <span className="rounded bg-[#0F2764] px-2.5 py-0.5 text-[11px] font-semibold text-white dark:bg-brand">
                Zero Per-Seat Tax
              </span>
            </div>

            <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                Per-extension fee for {seats} or unlimited phones
              </p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
                {currency === 'INR' ? '₹0 / phone' : '$0 / phone'}{' '}
                <span className="text-sm font-semibold">
                  &middot; Flat One-Time Build
                </span>
              </p>
              <p className="mt-1 text-[11px] text-emerald-800/80 dark:text-emerald-300/80">
                Deploy across 25, 100, or 500+ company extensions with zero
                recurring seat fees.
              </p>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  100% your company logo, app name, colors &amp; Play Store listing
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Hard-locked to your Asterisk / FreePBX / Grandstream domain
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  2-second camera QR login &amp; live BLF online/busy status included
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Optional 24-hour trial APK lock + HMAC unlock keys for your sales
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Request Branded Trial APK
            </a>
            <Link
              href="/contact"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0F2764] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand dark:bg-brand"
            >
              Get Reseller Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
