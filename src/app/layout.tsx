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
      'TeleStack Technologies | Full-Stack Software, Mobile, Embedded & VoIP Engineering',
    template: '%s | TeleStack Technologies',
  },
  description:
    'TeleStack Technologies engineers production Android, iOS, Web SaaS, Enterprise Software, Embedded/IoT firmware, and White-Label VoIP/SIP softphones.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'TeleStack Technologies — Engineering Software From Silicon to Cloud',
    description:
      'Android & TV, iOS, Next.js Web & SaaS, Enterprise Software, Embedded/IoT Systems, and White-Label SIP Telecom.',
    url: 'https://telestacktech.com',
    siteName: 'TeleStack Technologies',
    type: 'website',
  },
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
