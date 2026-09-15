import type { Metadata } from 'next';
import { Providers } from './providers';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { OrganizationSchema } from '@/components/schema';
import '@/global.css';

const siteUrl = 'https://www.vrlopes.com.br';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
  authors: [{ name: 'VR Lopes Engenharia', url: siteUrl }],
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
    url: siteUrl,
    siteName: 'VR Lopes Engenharia',
    title: 'VR Lopes Engenharia | Construção Civil no Amazonas',
    description:
      'Empresa especializada em obras públicas, residenciais, condominiais e industriais no Amazonas. Solidez, precisão e compromisso em cada entrega.',
    images: [
      {
        url: '/og_image_vr_lopes_1788272062823.jpg',
        width: 1200,
        height: 630,
        alt: 'VR Lopes Engenharia – Construção Civil no Amazonas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VR Lopes Engenharia | Construção Civil no Amazonas',
    description:
      'Empresa especializada em obras públicas, residenciais e industriais no Amazonas.',
    images: ['/og_image_vr_lopes_1788272062823.jpg'],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico' },
    ],
    apple: [{ url: '/favicon.svg' }],
  },
  verification: {
    // google: 'SEU_CODIGO_AQUI',  // Adicione após verificar no Google Search Console
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen w-full font-sans antialiased bg-background text-foreground">
        <OrganizationSchema />
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
