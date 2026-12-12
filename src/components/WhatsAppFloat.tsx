'use client';

import Link from 'next/link';
import { Phone, FileText, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/siteConfig';

export default function WhatsAppFloat() {
  const waHref = buildWhatsAppUrl(
    'Hi TeleStack Technologies, I would like to discuss a software / mobile / VoIP project.',
  );
  const contactHref = SITE_CONFIG.phoneNumber
    ? `tel:${SITE_CONFIG.phoneNumber}`
    : waHref;
  const isExternalContact = !SITE_CONFIG.phoneNumber;

  return (
    <>
      {/* Sticky Right-Edge Tabs (B2B Quick Actions) */}
      <div className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 flex-col overflow-hidden rounded-l-lg shadow-lg md:flex">
        <a
          href={contactHref}
          target={isExternalContact ? '_blank' : undefined}
          rel={isExternalContact ? 'noopener noreferrer' : undefined}
          className="flex items-center gap-2 bg-[#0F2764] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#17398f]"
        >
          {SITE_CONFIG.phoneNumber ? (
            <Phone className="h-3.5 w-3.5" />
          ) : (
            <MessageCircle className="h-3.5 w-3.5" />
          )}
          <span>{SITE_CONFIG.phoneNumber ? 'Call Now' : 'Chat Now'}</span>
        </a>
        <Link
          href="/contact"
          className="flex items-center gap-2 border-t border-white/15 bg-[#DC2626] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#b91c1c]"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Get Quote</span>
        </Link>
      </div>

      {/* Clean Corner WhatsApp Quick Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with TeleStack on WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
        style={{ width: 52, height: 52 }}
      >
        <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#DC2626] text-[10px] font-bold text-white shadow">
          1
        </span>
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.34 11.93-11.92 0-3.18-1.24-6.17-3.48-8.42Zm-8.46 18.33h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.22-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26C2.16 6.46 6.6 2.02 12.06 2.02c2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.46-4.44 9.9-9.89 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </>
  );
}
