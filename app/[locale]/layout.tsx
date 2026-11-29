import type { Metadata } from 'next'
import Script from 'next/script'
import { Heebo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { OG_IMAGE, OG_LOCALE } from '@/lib/alternates'
import { SERVICE_AREAS } from '@/lib/cities'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import AccessibilityWidget from '@/components/AccessibilityWidget'
import CookieNotice from '@/components/CookieNotice'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import SocialFloat from '@/components/SocialFloat'
import '../globals.css'

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

type Locale = 'he' | 'en' | 'fr' | 'ru'

// Self-hosted with a size-matched fallback: no render-blocking CSS and no layout shift when it loads
const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-heebo',
})

const BASE = 'https://www.nadlannow.co.il'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  return {
    metadataBase: new URL(BASE),
    title: {
      default: t('siteTitle'),
      template: `%s | ${t('brandName')} ${t('brandOf')}`,
    },
    description: t('siteDesc'),
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      title: t('siteTitle'),
      description: t('ogDesc'),
      locale: OG_LOCALE[locale],
      url: BASE,
      images: [OG_IMAGE],
    },
    verification: { google: 'CWZUZyy4u6UCK76rQ4f71IBlbL9mMn_EEVpmEIeGIMI' },
    twitter: {
      card: 'summary_large_image',
      title: t('siteTitle'),
      description: t('ogDesc'),
      images: [OG_IMAGE.url],
    },
  }
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  // Google uses this as the site name shown above search results
  name: 'שלומי לימור מבית LS נדל"ן',
  alternateName: ['Shlomy Limor of LS Real Estate', 'LS נדל"ן', 'LS Real Estate', 'LS Nadlan', 'נדלן נאו'],
  url: BASE,
  inLanguage: ['he', 'en', 'fr', 'ru'],
  potentialAction: {
    '@type': 'SearchAction',
    target: `${BASE}/he/properties?city={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  '@id': `${BASE}/#organization`,
  name: 'LS נדל"ן',
  alternateName: ['שלומי לימור מבית LS נדל"ן', 'Shlomy Limor of LS Real Estate', 'LS Real Estate', 'LS Nadlan'],
  url: BASE,
  logo: `${BASE}/logo.png`,
  image: `${BASE}/logo.png`,
  telephone: '+972-55-2702800',
  email: 'info@nadlannow.co.il',
  priceRange: '₪₪',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'פתח תקווה',
    addressRegion: 'מחוז המרכז',
    addressCountry: 'IL',
  },
  areaServed: [
    { '@type': 'Country', name: 'ישראל' },
    ...SERVICE_AREAS.map(city => ({ '@type': 'City', name: city })),
  ],
  knowsLanguage: ['he', 'en', 'fr', 'ru'],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '09:00', closes: '12:00' },
  ],
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'תיווך משרדים למכירה ולהשכרה' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'תיווך חנויות ושטחי מסחר' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'תיווך מחסנים ולוגיסטיקה' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'תיווך שטחי תעשייה' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'תיווך קרקעות מסחריות' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'תיווך דירות מגורים' } },
  ],
  foundingDate: '2019',
  // Same @id as the Person on the personal page, so search/AI engines link company and founder
  founder: { '@type': 'Person', '@id': `${BASE}/he/shlomy-limor#person`, name: 'שלומי לימור', url: `${BASE}/he/shlomy-limor` },
  slogan: 'תיווך נדל״ן מסחרי ומגורים עם ליווי אישי מהחיפוש ועד החתימה',
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!routing.locales.includes(locale as Locale)) notFound()
  // Lets pages render statically (next-intl otherwise reads request headers)
  setRequestLocale(locale)

  const messages = await getMessages()
  const dir = locale === 'he' ? 'rtl' : 'ltr'

  return (
    <html lang={locale} dir={dir} className={heebo.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        <a href="#main" className="skip-link">{(await getTranslations({ locale, namespace: 'meta' }))('skipLink')}</a>
        <NextIntlClientProvider messages={messages}>
          {children}
          <CookieNotice />
          <WhatsAppFloat />
          <SocialFloat />
          <AccessibilityWidget />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  )
}
