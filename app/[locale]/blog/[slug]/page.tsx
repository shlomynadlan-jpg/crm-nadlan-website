import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { articles, getLocalizedArticle, getLocalizedArticles, AUTHOR, type ArticleBlock } from '@/lib/articles'
import { buildSeo, INDEXED, OG_LOCALE } from '@/lib/alternates'
import { fetchCmsArticle, mdToHtml } from '@/lib/cms-articles'

const BASE = 'https://www.nadlannow.co.il'

export const dynamicParams = true

export function generateStaticParams() {
  return articles.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const t = await getTranslations('blog')
  const { slug, locale } = await params

  if (slug.startsWith('cms-')) {
    const cmsSlug = slug.slice(4)
    const cmsArticle = await fetchCmsArticle(cmsSlug)
    if (!cmsArticle) return { title: t('notFound') }
    return {
      title: cmsArticle.title,
      description: cmsArticle.excerpt ?? undefined,
      ...buildSeo(`/blog/${slug}`, locale, INDEXED.heOnly),
      openGraph: {
        title: cmsArticle.title,
        description: cmsArticle.excerpt ?? undefined,
        type: 'article',
        publishedTime: cmsArticle.published_at ?? cmsArticle.created_at,
        authors: [AUTHOR],
        locale: OG_LOCALE[locale],
        ...(cmsArticle.image_url ? { images: [{ url: cmsArticle.image_url, width: 1792, height: 1024 }] } : {}),
      },
    }
  }

  const article = getLocalizedArticle(slug, locale)
  if (!article) return { title: t('notFound') }
  return {
    title: article.title,
    description: article.description,
    ...buildSeo(`/blog/${article.slug}`, locale, INDEXED.article),
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.date,
      authors: [AUTHOR],
      images: [{ url: article.image, width: 1200, height: 630 }],
      locale: OG_LOCALE[locale],
    },
  }
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">{block.text}</h2>
    case 'ul':
      return (
        <ul className="list-disc pr-6 space-y-2 text-slate-600 leading-relaxed mb-5">
          {block.items?.map(item => <li key={item}>{item}</li>)}
        </ul>
      )
    case 'tip':
      return (
        <aside className="my-8 rounded-2xl p-6 border-r-4"
          style={{ background: 'rgba(201,168,76,0.08)', borderColor: '#C9A84C' }}>
          <p className="text-slate-700 leading-relaxed font-medium">💡 {block.text}</p>
        </aside>
      )
    default:
      return <p className="text-slate-600 leading-relaxed text-lg mb-5">{block.text}</p>
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const t = await getTranslations('blog')
  const tNav = await getTranslations('nav')
  const { slug, locale } = await params

  // CMS (dynamic) article
  if (slug.startsWith('cms-')) {
    const cmsSlug = slug.slice(4)
    const cmsArticle = await fetchCmsArticle(cmsSlug)
    if (!cmsArticle) notFound()
    const publishedDate = new Date(cmsArticle.published_at ?? cmsArticle.created_at)
      .toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' })
    const readingMinutes = Math.max(1, Math.round(cmsArticle.content.split(/\s+/).length / 200))
    return (
      <>
        <Navbar />
        <main id="main">
          {cmsArticle.image_url ? (
            <div className="relative h-[420px] md:h-[480px]">
              <Image src={cmsArticle.image_url} alt={cmsArticle.title} fill className="object-cover" priority sizes="100vw" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.35) 60%, rgba(15,23,42,0.45) 100%)' }} />
              <div className="absolute bottom-0 right-0 left-0 pb-10 px-6">
                <div className="max-w-3xl mx-auto text-white">
                  <nav aria-label="ניווט משני" className="text-sm text-blue-200 mb-4 flex items-center gap-2">
                    <Link href="/" className="hover:text-white">{tNav('home')}</Link>
                    <span aria-hidden="true">›</span>
                    <Link href="/blog" className="hover:text-white">{t('breadcrumbBlog')}</Link>
                  </nav>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {cmsArticle.tags?.slice(0, 4).map(tag => (
                      <span key={tag} className="text-[11px] bg-white/10 text-blue-200 border border-white/20 px-2.5 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-6">{cmsArticle.title}</h1>
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shrink-0 border-2 border-white/40" style={{ background: 'linear-gradient(135deg, #0077B6, #005A8E)' }} aria-hidden="true">של</span>
                    <p className="text-base md:text-lg text-blue-100 leading-snug">
                      מאת <strong className="text-white font-extrabold">{AUTHOR}</strong>
                      <span className="block text-sm text-blue-200">מתווך נדל"ן מסחרי · {publishedDate} · {readingMinutes} דקות קריאה</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="pt-28 pb-10 px-6" style={{ background: 'linear-gradient(135deg, #0F172A, #0077B6)' }}>
              <div className="max-w-3xl mx-auto text-white">
                <nav aria-label="ניווט משני" className="text-sm text-blue-200 mb-4 flex items-center gap-2">
                  <Link href="/" className="hover:text-white">{tNav('home')}</Link>
                  <span aria-hidden="true">›</span>
                  <Link href="/blog" className="hover:text-white">{t('breadcrumbBlog')}</Link>
                </nav>
                <div className="flex gap-2 flex-wrap mb-4">
                  {cmsArticle.tags?.slice(0, 4).map(tag => (
                    <span key={tag} className="text-[11px] bg-white/10 text-blue-200 border border-white/20 px-2.5 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-6">{cmsArticle.title}</h1>
                <div className="flex items-center gap-3">
                  <span className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shrink-0 border-2 border-white/40" style={{ background: 'linear-gradient(135deg, #0077B6, #005A8E)' }} aria-hidden="true">של</span>
                  <p className="text-base md:text-lg text-blue-100 leading-snug">
                    מאת <strong className="text-white font-extrabold">{AUTHOR}</strong>
                    <span className="block text-sm text-blue-200">מתווך נדל"ן מסחרי · {publishedDate} · {readingMinutes} דקות קריאה</span>
                  </p>
                </div>
              </div>
            </div>
          )}
          <article className="max-w-3xl mx-auto px-6 py-14">
            <div
              dir="rtl"
              className="prose-article"
              dangerouslySetInnerHTML={{ __html: mdToHtml(cmsArticle.content) }}
            />
            <div className="mt-14 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl shrink-0"
                style={{ background: 'linear-gradient(135deg, #0077B6, #005A8E)' }}>
                של
              </div>
              <div>
                <p className="font-bold text-slate-900">{AUTHOR}</p>
                <p className="text-sm text-slate-500">
                  {t('authorBio')}{' '}
                  <Link href="/contact" className="text-blue-600 hover:underline">{t('talkToMe')}</Link>
                </p>
              </div>
            </div>
          </article>
        </main>
        <Footer />
      </>
    )
  }

  const article = getLocalizedArticle(slug, locale)
  if (!article) notFound()

  const others = getLocalizedArticles(locale).filter(a => a.slug !== article.slug).slice(0, 2)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: 'he',
    author: { '@type': 'Person', name: AUTHOR, jobTitle: 'מתווך נדל"ן מורשה' },
    publisher: { '@type': 'RealEstateAgent', name: 'שלומי לימור', url: BASE },
    mainEntityOfPage: `${BASE}/blog/${article.slug}`,
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: tNav('home'), item: BASE },
      { '@type': 'ListItem', position: 2, name: t('breadcrumbBlog'), item: `${BASE}/blog` },
      { '@type': 'ListItem', position: 3, name: article.title },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Navbar />
      <main id="main">
        {/* Hero */}
        <div className="relative h-[420px] md:h-[480px]">
          <Image src={article.image} alt={article.imageAlt} fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.35) 60%, rgba(15,23,42,0.45) 100%)' }} />
          <div className="absolute bottom-0 right-0 left-0 pb-10 px-6">
            <div className="max-w-3xl mx-auto text-white">
              <nav aria-label="ניווט משני" className="text-sm text-blue-200 mb-4 flex items-center gap-2">
                <Link href="/" className="hover:text-white">{tNav('home')}</Link>
                <span aria-hidden="true">›</span>
                <Link href="/blog" className="hover:text-white">{t('breadcrumbBlog')}</Link>
              </nav>
              <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-4">{article.title}</h1>
              <p className="text-blue-100 text-sm">
                {AUTHOR} · {new Date(article.date).toLocaleDateString(locale === 'en' ? 'en-US' : locale === 'fr' ? 'fr-FR' : 'he-IL', { day: 'numeric', month: 'long', year: 'numeric' })} · {t('readingMinutes', { n: article.readingMinutes })}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <article className="max-w-3xl mx-auto px-6 py-14">
          {article.blocks.map((block, i) => <Block key={i} block={block} />)}

          {/* Author box */}
          <div className="mt-14 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl shrink-0"
              style={{ background: 'linear-gradient(135deg, #0077B6, #005A8E)' }}>
              של
            </div>
            <div>
              <p className="font-bold text-slate-900">{AUTHOR}</p>
              <p className="text-sm text-slate-500">
                {t('authorBio')}{' '}
                <Link href="/contact" className="text-blue-600 hover:underline">{t('talkToMe')}</Link>
              </p>
            </div>
          </div>
        </article>

        {/* More articles */}
        {others.length > 0 && (
          <div className="max-w-6xl mx-auto px-6 pb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">{t('moreArticles')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {others.map(a => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group block">
                  <article className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 card-hover h-full flex flex-col">
                    <div className="relative h-48">
                      <Image src={a.image} alt={a.imageAlt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{a.title}</h3>
                      <span className="text-blue-600 font-semibold text-sm mt-3 inline-block">{t('readShort')}</span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
