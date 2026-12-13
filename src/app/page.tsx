import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import BrandStackGrid from '@/components/BrandStackGrid';
import TechMarquee from '@/components/TechMarquee';
import IndustrySolutionsSection from '@/components/IndustrySolutionsSection';
import CapabilityCards from '@/components/CapabilityCards';
import WhiteLabelPreview from '@/components/WhiteLabelPreview';
import SoftphoneCostCompare from '@/components/SoftphoneCostCompare';
import CaseStudiesPreview from '@/components/CaseStudiesPreview';
import ProcessTimeline from '@/components/ProcessTimeline';
import FaqAccordion from '@/components/FaqAccordion';
import ProjectEstimator from '@/components/ProjectEstimator';

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do we receive full source code and Play Store / App Store ownership?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. For custom builds and enterprise white-label buyouts, we deliver complete Git repositories, signed release keys, and publish directly under your Google Play Console and Apple Developer accounts.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast can you rebrand and deliver the White-Label SIP Softphone?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We deliver an initial 24-hour branded trial APK tailored with your logo, brand colors, and locked PBX server domain within 24-48 hours, with full production builds following shortly after your verification.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which IP-PBX platforms work with TeleStack softphones?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard SIP RFC-3261 platforms including Asterisk, FreePBX, Issabel, VitalPBX, Grandstream UCM, Yeastar, FusionPBX / FreeSWITCH, and Kamailio over UDP, TCP, or encrypted TLS + SRTP.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build hardware-to-cloud products combining Embedded IoT and Mobile/Web?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We regularly pair ESP32/STM32 or Embedded Linux hardware (BLE, MQTT, UART, audio DSPs) with companion Android, iOS, and Next.js operator dashboards under one unified architecture.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do billing, GST invoicing, and international US/EU contracts work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'TeleStack Technologies is a registered Indian MSME (UDYAM-TN-16-0026610). We work with both Indian enterprises and international US/EU/APAC partners via milestone-based or retainer agreements.',
      },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA),
        }}
      />
      {/* Clean Corporate Engineering Hero */}
      <HeroSection />

      {/* Clean Boxed Platform & Technology Matrix */}
      <BrandStackGrid />

      {/* Clean Horizontal Ecosystem Strip */}
      <TechMarquee />

      {/* Solutions by Industry */}
      <IndustrySolutionsSection />

      {/* 6 Core Engineering Services */}
      <section
        id="capabilities"
        className="border-b border-slate-200 bg-slate-50/70 py-20 transition-colors dark:border-slate-800 dark:bg-[#090F1E]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
                Engineering Services
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2764] sm:text-4xl dark:text-white">
                End-to-End Engineering Across Every Stack
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Dedicated Kotlin, Swift, Next.js, Embedded C++, and VoIP
                engineers working as one coordinated team.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F2764] hover:text-brand dark:text-brand-light"
            >
              All engineering services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <CapabilityCards />
        </div>
      </section>

      {/* Flagship Product: White-Label SIP Softphone */}
      <section
        id="voip"
        className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#070B16]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
                Flagship Telecom Product
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2764] sm:text-4xl dark:text-white">
                White-Label SIP Softphone for IP-PBX &amp; VoIP Providers
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Give your business clients a branded Android &amp; iOS dialer
                locked to your PBX server with 2-second QR login and live BLF
                presence—eliminating per-seat softphone licensing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                No Per-Seat Fees
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Live BLF Presence
              </span>
              <Link
                href="/softphone"
                className="inline-flex items-center gap-1 rounded-lg bg-[#0F2764] px-3.5 py-1.5 font-semibold text-white transition-colors hover:bg-brand dark:bg-brand dark:hover:bg-brand-dark"
              >
                Full Product Details
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <WhiteLabelPreview />
          <SoftphoneCostCompare />
        </div>
      </section>

      {/* Shipped Case Studies */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-20 transition-colors dark:border-slate-800 dark:bg-[#090F1E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
                Selected Work
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2764] sm:text-4xl dark:text-white">
                Recent Engineering Deployments
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F2764] hover:text-brand dark:text-brand-light"
            >
              View all case studies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <CaseStudiesPreview />
        </div>
      </section>

      {/* Delivery Process */}
      <section
        id="process"
        className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#070B16]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
              Delivery Process
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2764] sm:text-4xl dark:text-white">
              Structured From Discovery to Store Release
            </h2>
          </div>

          <ProcessTimeline />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-20 transition-colors dark:border-slate-800 dark:bg-[#090F1E]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
              Questions &amp; Answers
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2764] sm:text-3xl dark:text-white">
              Frequently Asked Engineering Questions
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* Scope Estimator CTA */}
      <section
        id="estimator"
        className="bg-white py-20 transition-colors dark:bg-[#070B16]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
              Request Proposal
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2764] sm:text-4xl dark:text-white">
              Scope Your Project or Request a Branded Trial APK
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Select your target platforms below and send your brief directly to{' '}
              <span className="font-mono text-slate-900 dark:text-slate-200">
                aravinth@telestacktech.com
              </span>{' '}
              or WhatsApp.
            </p>
          </div>

          <ProjectEstimator />
        </div>
      </section>
    </div>
  );
}
