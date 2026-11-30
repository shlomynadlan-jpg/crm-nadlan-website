import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SERVICES } from '@/lib/services'
import { BASE, buildSeo, INDEXED, OG_IMAGE } from '@/lib/alternates'

const TITLE = 'שירותי תיווך נדל"ן מסחרי'
const DESCRIPTION = 'תיווך, השכרה ומכירה של משרדים, חנויות, מחסנים ומבני תעשייה: כל השירותים של LS נדל"ן במקום אחד.'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: TITLE,
    description: DESCRIPTION,
    // Service content is Hebrew-only, like the service pages themselves.
    ...buildSeo('/services', locale, INDEXED.heOnly),
    openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', images: [OG_IMAGE] },
  }
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'בית', item: `${BASE}/${locale}` },
      { '@type': 'ListItem', position: 2, name: 'שירותים', item: `${BASE}/${locale}/services` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Navbar />
      <main id="main" dir="rtl">
        <header className="py-16 px-6 text-white" style={{ background: 'linear-gradient(135deg, #0F172A, #0077B6)' }}>
          <div className="max-w-3xl mx-auto">
            <nav aria-label="ניווט משני" className="text-sm text-blue-200 mb-4 flex items-center gap-2">
              <Link href="/" className="hover:text-white">בית</Link>
              <span aria-hidden="true">›</span>
              <span>שירותים</span>
            </nav>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-5">{TITLE}</h1>
            <p className="text-blue-100 leading-relaxed text-lg">{DESCRIPTION}</p>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-6 py-14 grid gap-5">
          {SERVICES.map(s => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="block rounded-2xl border border-slate-200 p-6 hover:border-blue-400 hover:shadow-md transition">
              <h2 className="text-xl font-bold text-slate-900 mb-2">{s.h1}</h2>
              <p className="text-slate-600 leading-relaxed">{s.description}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
