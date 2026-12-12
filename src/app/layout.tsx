import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://telestacktech.com'),
  title: {
    default:
      'TeleStack Technologies | Mobile, Cloud, AI Bots, Embedded & White-Label VoIP Engineering',
    template: '%s | TeleStack Technologies',
  },
  description:
    'TeleStack Technologies engineers Flutter, KMP, Android & iOS apps, Next.js SaaS, GCP/AWS/Azure/Cloudflare & Firebase/Supabase/Appwrite backends, Chatwoot CRM, WhatsApp/Telegram AI bots, Embedded IoT, and White-Label SIP Softphones.',
  keywords: [
    'TeleStack Technologies',
    'white label SIP softphone',
    'custom Android SIP client',
    'Asterisk FreePBX mobile app',
    'Flutter app development India',
    'Kotlin Multiplatform KMP',
    'Next.js SaaS development',
    'Firebase Supabase Appwrite developer',
    'GCP AWS Azure Cloudflare engineering',
    'WhatsApp Telegram AI bot development',
    'Chatwoot CRM integration',
    'Embedded IoT firmware ESP32',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title:
      'TeleStack Technologies — Cloud, Mobile, Real-Time, AI Bots & VoIP Engineering',
    description:
      'Full-stack engineering across Flutter, KMP, Android/iOS, Next.js SaaS, GCP/AWS/Azure, Firebase/Supabase/Appwrite, Chatwoot, WhatsApp/Telegram AI bots, Embedded IoT & White-Label SIP Softphones.',
    url: 'https://telestacktech.com',
    siteName: 'TeleStack Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'TeleStack Technologies | Mobile, Cloud, AI Bots & White-Label VoIP',
    description:
      'Custom Flutter/KMP, Android/iOS, Next.js SaaS, Cloud/BaaS, AI Bots, Chatwoot CRM, Embedded IoT & White-Label SIP Softphones.',
  },
};

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': 'https://telestacktech.com/#organization',
      name: 'TeleStack Technologies',
      url: 'https://telestacktech.com',
      logo: 'https://telestacktech.com/favicon.svg',
      email: 'aravinth@telestacktech.com',
      identifier: 'UDYAM-TN-16-0026610',
      description:
        'Full-stack software, mobile, cloud, AI bot, embedded IoT, and white-label VoIP/SIP engineering studio.',
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
      areaServed: ['IN', 'US', 'GB', 'AE', 'SG'],
      knowsAbout: [
        'White-Label SIP Softphone',
        'Asterisk and FreePBX',
        'Flutter and Kotlin Multiplatform',
        'Android and Android TV',
        'iOS CallKit and PushKit',
        'Next.js and TypeScript',
        'Google Cloud Platform, AWS, Azure, Cloudflare',
        'Firebase, Supabase, Appwrite',
        'Chatwoot, CRM, Headless CMS',
        'WhatsApp and Telegram AI Bots',
        'Embedded Systems and IoT',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://telestacktech.com/#website',
      url: 'https://telestacktech.com',
      name: 'TeleStack Technologies',
      publisher: {
        '@id': 'https://telestacktech.com/#organization',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900 antialiased transition-colors dark:bg-[#070B16] dark:text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <ThemeProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
