'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Smartphone,
  Layers,
  Globe,
  Cloud,
  Bot,
  MessageSquareMore,
  Cpu,
  Radio,
  QrCode,
  PhoneCall,
  Building2,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { INDUSTRY_SOLUTIONS } from '@/data/industries';

const SERVICE_MENU = [
  {
    title: 'Flutter & KMP Cross-Platform',
    desc: 'Shared codebases for iOS, Android & Desktop',
    href: '/services#cross-platform',
    Icon: Layers,
  },
  {
    title: 'Native Android, TV & iOS',
    desc: 'Kotlin, SwiftUI, CallKit & foreground services',
    href: '/services#android',
    Icon: Smartphone,
  },
  {
    title: 'Cloud & BaaS Platforms',
    desc: 'GCP, AWS, Azure, Cloudflare, Firebase, Supabase & Appwrite',
    href: '/services#cloud-baas',
    Icon: Cloud,
  },
  {
    title: 'Web Apps, CMS & SaaS',
    desc: 'Next.js dashboards, Headless CMS & APIs',
    href: '/services#web',
    Icon: Globe,
  },
  {
    title: 'AI, WhatsApp & Telegram Bots',
    desc: 'Automated Cloud API & LLM/RAG workflows',
    href: '/services#ai-bots',
    Icon: Bot,
  },
  {
    title: 'Chatwoot, CRM & ERP',
    desc: 'Omnichannel helpdesk, Zoho/Odoo & custom CRM',
    href: '/services#crm-chatwoot',
    Icon: MessageSquareMore,
  },
  {
    title: 'Real-Time & VoIP / SIP',
    desc: 'WebSockets, WebRTC, Asterisk & FreePBX',
    href: '/services#realtime-voip',
    Icon: Radio,
  },
  {
    title: 'Embedded Systems & IoT',
    desc: 'ESP32, STM32, C/C++, BLE & Embedded Linux',
    href: '/services#embedded',
    Icon: Cpu,
  },
];

const PRODUCT_MENU = [
  {
    title: 'White-Label SIP Softphone',
    desc: 'Branded Android + TV + iOS client for PBX providers',
    href: '/softphone',
    Icon: PhoneCall,
  },
  {
    title: 'SIP QR Provisioning Tool',
    desc: 'Client-side QR generator for FreePBX & Asterisk',
    href: '/qr-tool',
    Icon: QrCode,
  },
];

type MenuKey = 'services' | 'industries' | 'products' | null;

export default function Navbar() {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const linkClass = (href: string) =>
    `text-sm font-medium transition-colors ${
      pathname === href
        ? 'text-[#0F2764] font-semibold dark:text-brand-light'
        : 'text-slate-700 hover:text-[#0F2764] dark:text-slate-300 dark:hover:text-white'
    }`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-[#070B16]/95"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/favicon.svg"
            alt="TeleStack Technologies"
            className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-[#0F2764] dark:text-white">
              TeleStack
            </span>
            <span className="text-[10px] font-semibold tracking-widest text-slate-500 uppercase dark:text-brand-light">
              Technologies
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {/* Services */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === 'services' ? null : 'services'))
              }
              className={`inline-flex items-center gap-1 py-1.5 text-sm font-medium transition-colors ${
                pathname === '/services' || openMenu === 'services'
                  ? 'text-[#0F2764] dark:text-brand-light'
                  : 'text-slate-700 hover:text-[#0F2764] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.14 }}
                  className="absolute top-full left-0 w-[560px] pt-2"
                >
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-[#0B1222]">
                    <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                      <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                        Engineering Services
                      </span>
                      <Link
                        href="/services"
                        className="text-xs font-semibold text-brand hover:underline dark:text-brand-light"
                      >
                        View all &rarr;
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SERVICE_MENU.map(({ title, desc, href, Icon }) => (
                        <Link
                          key={title}
                          href={href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        >
                          <div className="mt-0.5 rounded-md border border-slate-200 bg-slate-50 p-1.5 text-[#0F2764] dark:border-slate-700 dark:bg-slate-900 dark:text-brand-light">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-900 dark:text-white">
                              {title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                              {desc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('industries')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === 'industries' ? null : 'industries',
                )
              }
              className={`inline-flex items-center gap-1 py-1.5 text-sm font-medium transition-colors ${
                pathname === '/industries' || openMenu === 'industries'
                  ? 'text-[#0F2764] dark:text-brand-light'
                  : 'text-slate-700 hover:text-[#0F2764] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Industries
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === 'industries' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'industries' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.14 }}
                  className="absolute top-full left-0 w-[460px] pt-2"
                >
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-[#0B1222]">
                    <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                      <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                        Solutions by Industry
                      </span>
                      <Link
                        href="/industries"
                        className="text-xs font-semibold text-brand hover:underline dark:text-brand-light"
                      >
                        All industries &rarr;
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {INDUSTRY_SOLUTIONS.map((ind) => (
                        <Link
                          key={ind.slug}
                          href={`/industries#${ind.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0F2764] dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white"
                        >
                          <Building2 className="h-3.5 w-3.5 shrink-0 text-brand dark:text-brand-light" />
                          <span>{ind.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Products */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('products')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === 'products' ? null : 'products'))
              }
              className={`inline-flex items-center gap-1 py-1.5 text-sm font-medium transition-colors ${
                pathname === '/softphone' ||
                pathname === '/qr-tool' ||
                openMenu === 'products'
                  ? 'text-[#0F2764] dark:text-brand-light'
                  : 'text-slate-700 hover:text-[#0F2764] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Products
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === 'products' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'products' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.14 }}
                  className="absolute top-full left-0 w-[330px] pt-2"
                >
                  <div className="space-y-1 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-[#0B1222]">
                    {PRODUCT_MENU.map(({ title, desc, href, Icon }) => (
                      <Link
                        key={title}
                        href={href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
                      >
                        <div className="mt-0.5 rounded-md border border-slate-200 bg-slate-50 p-1.5 text-[#0F2764] dark:border-slate-700 dark:bg-slate-900 dark:text-brand-light">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">
                            {title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                            {desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/work" className={linkClass('/work')}>
            Work
          </Link>
          <Link href="/about" className={linkClass('/about')}>
            About
          </Link>
          <Link href="/contact" className={linkClass('/contact')}>
            Contact
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light and Dark Theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {mounted && theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2764] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand dark:bg-brand dark:hover:bg-brand-dark"
          >
            Get Quote
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light and Dark Theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            {mounted && theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-[#0B1121] lg:hidden"
          >
            <div className="flex flex-col gap-1.5 text-sm">
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Services
              </Link>
              <Link
                href="/industries"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Solutions by Industry
              </Link>
              <Link
                href="/softphone"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                White-Label SIP Softphone
              </Link>
              <Link
                href="/qr-tool"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-medium text-brand hover:bg-slate-100 dark:text-brand-light dark:hover:bg-slate-800"
              >
                QR Provisioning Tool
              </Link>
              <Link
                href="/work"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Work &amp; Case Studies
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F2764] px-4 py-2.5 text-sm font-semibold text-white dark:bg-brand"
              >
                Get Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
