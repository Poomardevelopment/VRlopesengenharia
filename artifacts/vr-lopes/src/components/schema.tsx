/**
 * Schema.org JSON-LD para VR Lopes Engenharia
 * Inclui: Organization, GeneralContractor (LocalBusiness), WebSite,
 * BreadcrumbList, Service e FAQPage.
 */

import { COMPANY_INFO, CORE_SERVICES } from '@/data/services';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { readSiteSettings } from "@/lib/site-settings-server";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

const AREA_SERVED = [
  { '@type': 'City', name: 'Manaus', containedInPlace: { '@type': 'State', name: 'Amazonas' } },
  { '@type': 'State', name: 'Amazonas', containedInPlace: { '@type': 'Country', name: 'Brasil' } },
  { '@type': 'Place', name: 'Região Norte do Brasil' },
];

export async function OrganizationSchema() {
  const settings = await readSiteSettings();
  const telephone = `+${settings.whatsapp}`;
  const sameAs = [settings.instagramUrl, settings.facebookUrl, settings.linkedinUrl].filter(Boolean);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: COMPANY_INFO.legalName,
        alternateName: [...COMPANY_INFO.alternateNames],
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/vr-lopes-logo.svg`,
          width: 200,
          height: 60,
        },
        description:
          'Empresa de engenharia e construção civil especializada em obras públicas, residenciais de alto padrão, reformas em condomínios, obras corporativas e industriais no Amazonas e Região Norte.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: COMPANY_INFO.streetAddress,
          addressLocality: COMPANY_INFO.city,
          addressRegion: COMPANY_INFO.state,
          postalCode: COMPANY_INFO.postalCode,
          addressCountry: COMPANY_INFO.country,
        },
        telephone,
        ...(settings.email ? { email: settings.email } : {}),
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone,
            ...(settings.email ? { email: settings.email } : {}),
            contactType: 'sales',
            areaServed: 'BR',
            availableLanguage: ['Portuguese'],
          },
        ],
        sameAs,
      },
      {
        '@type': 'GeneralContractor',
        '@id': `${SITE_URL}/#localbusiness`,
        name: SITE_NAME,
        legalName: COMPANY_INFO.legalName,
        url: SITE_URL,
        image: `${SITE_URL}/og_image_vr_lopes_1788272062823.jpg`,
        logo: `${SITE_URL}/vr-lopes-logo.svg`,
        description:
          'Construtora e empresa de engenharia civil em Manaus, AM. Execução de obras públicas, construção residencial de alto padrão, manutenção de condomínios e fornecimento de materiais no Amazonas.',
        priceRange: '$$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: COMPANY_INFO.streetAddress,
          addressLocality: COMPANY_INFO.city,
          addressRegion: COMPANY_INFO.state,
          postalCode: COMPANY_INFO.postalCode,
          addressCountry: COMPANY_INFO.country,
        },
        telephone,
        ...(settings.email ? { email: settings.email } : {}),
        areaServed: AREA_SERVED,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: COMPANY_INFO.latitude,
          longitude: COMPANY_INFO.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:00',
            closes: '18:00',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Serviços de Engenharia Civil',
          itemListElement: CORE_SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              description: service.description,
              serviceType: service.serviceType,
              url: `${SITE_URL}${service.path}`,
            },
          })),
        },
        sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${SITE_URL}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/projetos?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return <JsonLd data={schema} />;
}

export function BreadcrumbSchema({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  const fullItems = [{ name: 'Início', path: '/' }, ...items];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: fullItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };

  return <JsonLd data={schema} />;
}

export function ServiceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: AREA_SERVED,
  };

  return <JsonLd data={schema} />;
}

export function FaqSchema({
  items,
}: {
  items: ReadonlyArray<{ question: string; answer: string }>;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return <JsonLd data={schema} />;
}
