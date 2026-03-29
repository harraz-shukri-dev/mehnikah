export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://mehnikah.com/#website",
        "url": "https://mehnikah.com",
        "name": "Mehnikah",
        "description": "Premium Wedding Photography Services",
        "publisher": { "@id": "https://mehnikah.com/#organization" },
        "potentialAction": [
          {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://mehnikah.com/?s={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        ],
        "inLanguage": "en-MY"
      },
      {
        "@type": "PhotographyBusiness",
        "@id": "https://mehnikah.com/#organization",
        "name": "Mehnikah Wedding Photography",
        "url": "https://mehnikah.com",
        "logo": "https://mehnikah.com/images/logo.png",
        "image": "https://mehnikah.com/images/og-main.jpg",
        "description": "Guratan memori antara dua hati. Professional wedding, pre-wedding, and engagement photography services.",
        "telephone": "+601137402668",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jalan Memori Indah",
          "addressLocality": "Kuala Lumpur",
          "addressRegion": "Kuala Lumpur",
          "postalCode": "50000",
          "addressCountry": "MY"
        },
        "priceRange": "$$$",
        "sameAs": [
          "https://www.instagram.com/mehnikah.co",
          "https://www.facebook.com/mehnikah"
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://mehnikah.com/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://mehnikah.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Portfolio",
            "item": "https://mehnikah.com/portfolio"
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
