/**
 * Schema.org JSON-LD para VR Lopes Engenharia
 * Inclui: LocalBusiness, Organization e breadcrumbs
 * Adicione este componente em src/app/layout.tsx dentro de <body>
 */

const siteUrl = 'https://www.vrlopes.com.br';

export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'VR Lopes Engenharia',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/vr-lopes-logo.svg`,
          width: 200,
          height: 60,
        },
        description:
          'Empresa de engenharia e construção civil especializada em obras públicas, residenciais, condominiais, corporativas e industriais no Amazonas e Região Norte.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Manaus',
          addressRegion: 'AM',
          addressCountry: 'BR',
        },
        areaServed: {
          '@type': 'GeoCircle',
          geoMidpoint: {
            '@type': 'GeoCoordinates',
            latitude: -3.119,
            longitude: -60.0212,
          },
          geoRadius: '500000',
        },
        sameAs: [
          // 'https://www.instagram.com/vrlopes.engenharia',
          // 'https://www.linkedin.com/company/vrlopes',
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#localbusiness`,
        name: 'VR Lopes Engenharia',
        url: siteUrl,
        image: `${siteUrl}/og_image_vr_lopes_1788272062823.jpg`,
        description:
          'Construtora e empresa de engenharia em Manaus, AM. Obras públicas, residenciais, condominiais e industriais.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Manaus',
          addressRegion: 'Amazonas',
          addressCountry: 'BR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -3.119,
          longitude: -60.0212,
        },
        priceRange: '$$',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:00',
            closes: '18:00',
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'VR Lopes Engenharia',
        inLanguage: 'pt-BR',
        publisher: { '@id': `${siteUrl}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${siteUrl}/projetos?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
