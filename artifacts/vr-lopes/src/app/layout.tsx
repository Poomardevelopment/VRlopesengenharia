import type { Metadata } from 'next';
import { Providers } from './providers';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as SonnerToaster } from '@/components/ui/sonner';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { OrganizationSchema } from '@/components/schema';
import { AnalyticsScripts } from '@/components/analytics-scripts';
import { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_URL } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import '@/global.css';
import { SiteSettingsProvider } from '@/components/site-settings-provider';
import { readSiteSettings } from '@/lib/site-settings-server';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'VR Lopes Engenharia | Construção Civil no Amazonas',
    template: '%s | VR Lopes Engenharia',
  },
  description:
    'VR Lopes Engenharia: empresa especializada em obras públicas, residenciais, condominiais, corporativas e industriais no Amazonas e Região Norte. Solidez, precisão e compromisso.',
  keywords: [
    'engenharia Manaus',
    'construtora Amazonas',
    'obras públicas Manaus',
    'construção civil Manaus',
    'reforma predial Amazonas',
    'empresa de engenharia Manaus',
    'VR Lopes',
    'obras residenciais Manaus',
    'construção industrial Amazonas',
  ],
  authors: [{ name: 'VR Lopes Engenharia', url: SITE_URL }],
  creator: 'VR Lopes Engenharia',
  publisher: 'VR Lopes Engenharia',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'VR Lopes Engenharia',
    title: 'VR Lopes Engenharia | Construção Civil no Amazonas',
    description:
      'Empresa especializada em obras públicas, residenciais, condominiais e industriais no Amazonas. Solidez, precisão e compromisso em cada entrega.',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VR Lopes Engenharia | Construção Civil no Amazonas',
    description:
      'Empresa especializada em obras públicas, residenciais e industriais no Amazonas.',
    images: [DEFAULT_OG_IMAGE_URL],
  },
  icons: {
    icon: [{ url: '/favicon.svg?v=2', type: 'image/svg+xml', sizes: 'any' }],
    shortcut: ['/favicon.svg?v=2'],
    apple: [{ url: '/favicon.svg?v=2' }],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.trim(),
        },
      }
    : {}),
};

// Contatos e redes vêm do banco (editáveis em /admin), então as páginas são geradas a cada acesso.
export const dynamic = 'force-dynamic';

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteSettings = await readSiteSettings();

  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-screen w-full font-sans antialiased bg-background text-foreground">
        <AnalyticsScripts />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Ir para o conteúdo principal
        </a>
        <OrganizationSchema />
        <Providers>
          <SiteSettingsProvider value={siteSettings}>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <Toaster />
            <SonnerToaster richColors position="top-right" />
          </SiteSettingsProvider>
        </Providers>
      </body>
    </html>
  );
}
