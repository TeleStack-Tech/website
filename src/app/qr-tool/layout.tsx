import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Free SIP QR Code Provisioning Tool',
  description:
    'Generate instant client-side SIP provisioning QR codes for Asterisk, FreePBX, Grandstream, and TeleStack White-Label Android & iOS softphones.',
  alternates: {
    canonical: '/qr-tool',
  },
};

export default function QrToolLayout({ children }: { children: ReactNode }) {
  return children;
}
