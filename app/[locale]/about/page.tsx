import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import LegalPage from '@/components/LegalPage'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { buildSeo } from '@/lib/alternates'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const titles: Record<string, string> = {
    he: 'אודות',
    en: 'About Us',
    fr: 'À Propos',
    ru: 'О нас',
  }
  const descs: Record<string, string> = {
    he: 'LS נדל"ן — חברת תיווך המתמחה בנכסים מסחריים ומגורים. הכירו אותנו ואת הדרך שבה אנחנו עובדים.',
    en: 'LS Real Estate — a brokerage specializing in commercial and residential properties. Learn who we are and how we work.',
    fr: 'LS Immobilier — une agence spécialisée dans les biens commerciaux et résidentiels. Découvrez qui nous sommes.',
    ru: 'LS Недвижимость — брокерская компания, специализирующаяся на коммерческой и жилой недвижимости. Узнайте, кто мы и как работаем.',
  }
  return {
    title: titles[locale] ?? titles.he,
    description: descs[locale] ?? descs.he,
    ...buildSeo('/about', locale),
  }
}

type ContentMap = {
  title: string
  subtitle: string
  whoTitle: string
  whoPara: string
  founderTitle: string
  founderName: string
  founderText: string
  founderCta: string
  specTitle: string
  specItems: { bold: string; text: string }[]
  howTitle: string
  howItems: { bold: string; text: string }[]
  contactTitle: string
  contactPara: string
  contactPhone: string
  contactEmail: string
  contactForm: string
  contactHours: string
}

const CONTENT: Record<string, ContentMap> = {
  he: {
    title: 'אודות LS נדל"ן',
    subtitle: 'מי אנחנו ואיך אנחנו עובדים',
    whoTitle: 'מי אנחנו',
    whoPara: 'LS נדל״ן נוסדה בשנת 2019 על ידי שלומי לימור. החברה מתמחה בנכסים מסחריים ובנכסי מגורים ברחבי מרכז הארץ, ומלווה בעלי נכסים, שוכרים, רוכשים ומשקיעים — מהחיפוש הראשון ועד חתימת ההסכם.',
    founderTitle: "מי עומד מאחורי LS נדל״ן",
    founderName: "שלומי לימור",
    founderText: "מתווך נדל״ן מורשה (רישיון 3151306) ומייסד החברה. מתמחה בנכסים מסחריים, נכסים מניבים, מגורים ותיווך עסקים בפתח תקווה, גוש דן והשרון.",
    founderCta: "להכיר את שלומי לימור",
    specTitle: 'במה אנחנו מתמחים',
    specItems: [
      { bold: 'משרדים', text: ' — השכרה ומכירה של שטחי משרדים, ממשרדי בוטיק ועד קומות שלמות במגדלים.' },
      { bold: 'חנויות ושטחי מסחר', text: ' — חזיתות מסחריות, מרכזים מסחריים ושטחי קמעונאות.' },
      { bold: 'מחסנים ולוגיסטיקה', text: ' — שטחי אחסנה, מרלוגים ותעשייה קלה.' },
      { bold: 'דאטה סנטרים', text: ' — שטחים ייעודיים למרכזי מידע ותשתיות טכנולוגיות.' },
      { bold: 'קרקעות ואדמות', text: ' — קרקעות לבנייה, חקלאות, השקעה ופיתוח.' },
      { bold: 'מגורים', text: ' — דירות ופנטהאוזים למכירה ולהשכרה.' },
      { bold: 'מכירת עסקים', text: ' — ליווי דיסקרטי במכירת עסקים פעילים, כולל טיפול בהעברת זכויות השכירות.' },
    ],
    howTitle: 'איך אנחנו עובדים',
    howItems: [
      { bold: 'מידע מדויק', text: ' — כל נכס נבדק לפני שהוא עולה לאתר, כולל נתוני שטח, מחיר ומצב משפטי בסיסי.' },
      { bold: 'זמינות', text: ' — מענה מהיר לכל פנייה, בטלפון, בוואטסאפ או במייל.' },
      { bold: 'ליווי אישי', text: ' — סיורים בנכסים, ניהול משא ומתן וליווי עד לחתימה.' },
      { bold: 'שקיפות', text: ' — עמלת התיווך וההתחייבויות מוגדרות מראש בהזמנת שירותי תיווך כדין.' },
    ],
    contactTitle: 'יצירת קשר',
    contactPara: 'מחפשים נכס או רוצים לשווק נכס שבבעלותכם? נשמח לדבר:',
    contactPhone: 'שלומי לימור',
    contactEmail: 'דוא״ל',
    contactForm: 'טופס יצירת קשר באתר',
    contactHours: 'שעות פעילות: א׳–ה׳ 09:00–19:00, ו׳ 09:00–12:00.',
  },
  en: {
    title: 'About LS Real Estate',
    subtitle: 'Who we are and how we work',
    whoTitle: 'Who We Are',
    whoPara: 'LS Real Estate was founded in 2019 by Shlomy Limor. The company specializes in commercial and residential properties across central Israel, guiding property owners, tenants, buyers, and investors — from the first search to signing the agreement.',
    founderTitle: "The Person Behind LS Real Estate",
    founderName: "Shlomy Limor",
    founderText: "Licensed real estate broker (license 3151306) and founder of the company, specializing in commercial, income-producing and residential property and business sales in Petah Tikva, Gush Dan and the Sharon.",
    founderCta: "Meet Shlomy Limor (Hebrew)",
    specTitle: 'Our Specialties',
    specItems: [
      { bold: 'Offices', text: ' — Rental and sale of office spaces, from boutique offices to full floors in towers.' },
      { bold: 'Retail & Commercial Spaces', text: ' — Street-front retail, shopping centers, and retail units.' },
      { bold: 'Warehouses & Logistics', text: ' — Storage facilities, logistics centers, and light industrial spaces.' },
      { bold: 'Data Centers', text: ' — Dedicated spaces for data centers and technology infrastructure.' },
      { bold: 'Land & Fields', text: ' — Land for construction, agriculture, investment, and development.' },
      { bold: 'Residential', text: ' — Apartments and penthouses for sale and rent.' },
      { bold: 'Business Sales', text: ' — Discrete guidance in the sale of active businesses, including transfer of lease rights.' },
    ],
    howTitle: 'How We Work',
    howItems: [
      { bold: 'Accurate Information', text: ' — Every property is vetted before listing, including area data, price, and basic legal status.' },
      { bold: 'Availability', text: ' — Fast response to every inquiry, by phone, WhatsApp, or email.' },
      { bold: 'Personal Guidance', text: ' — Property tours, negotiation management, and support through signing.' },
      { bold: 'Transparency', text: ' — Brokerage fees and commitments are defined upfront in a signed brokerage order, as required by law.' },
    ],
    contactTitle: 'Contact Us',
    contactPara: 'Looking for a property or want to list one you own? We\'d love to talk:',
    contactPhone: 'Shlomy Limor',
    contactEmail: 'Email',
    contactForm: 'Online contact form',
    contactHours: 'Business hours: Sun–Thu 09:00–19:00, Fri 09:00–12:00.',
  },
  ru: {
    title: 'О компании LS Недвижимость',
    subtitle: 'Кто мы и как работаем',
    whoTitle: 'Кто мы',
    whoPara: 'LS Недвижимость основана в 2019 году Шломи Лимором. Компания специализируется на коммерческой и жилой недвижимости по всему центральному Израилю и сопровождает владельцев, арендаторов, покупателей и инвесторов — от первого поиска до подписания договора.',
    founderTitle: "Кто стоит за LS Недвижимость",
    founderName: "Шломи Лимор",
    founderText: "Лицензированный брокер по недвижимости (лицензия 3151306) и основатель компании. Специализируется на коммерческой, доходной и жилой недвижимости и продаже бизнеса в Петах-Тикве, Гуш-Дане и Шароне.",
    founderCta: "Познакомиться с Шломи Лимором (на иврите)",
    specTitle: 'Наши специализации',
    specItems: [
      { bold: 'Офисы', text: ' — аренда и продажа офисных помещений, от небольших офисов до целых этажей в башнях.' },
      { bold: 'Магазины и торговые площади', text: ' — торговые фасады, торговые центры и розничные площади.' },
      { bold: 'Склады и логистика', text: ' — складские помещения, логистические центры и лёгкая промышленность.' },
      { bold: 'Дата-центры', text: ' — специализированные площади для центров обработки данных и технологической инфраструктуры.' },
      { bold: 'Земельные участки', text: ' — земля под строительство, сельское хозяйство, инвестиции и развитие.' },
      { bold: 'Жилая недвижимость', text: ' — квартиры и пентхаусы на продажу и в аренду.' },
      { bold: 'Продажа бизнеса', text: ' — конфиденциальное сопровождение при продаже действующих предприятий, включая переоформление прав аренды.' },
    ],
    howTitle: 'Как мы работаем',
    howItems: [
      { bold: 'Точная информация', text: ' — каждый объект проверяется перед публикацией: данные о площади, цена и базовый правовой статус.' },
      { bold: 'Доступность', text: ' — быстрый ответ на любой запрос по телефону, WhatsApp или email.' },
      { bold: 'Личное сопровождение', text: ' — просмотры объектов, ведение переговоров и поддержка до подписания.' },
      { bold: 'Прозрачность', text: ' — комиссия и обязательства фиксируются заранее в подписанном договоре, как того требует закон.' },
    ],
    contactTitle: 'Свяжитесь с нами',
    contactPara: 'Ищете объект или хотите выставить свою недвижимость? Рады поговорить:',
    contactPhone: 'Шломи Лимор',
    contactEmail: 'Email',
    contactForm: 'Онлайн-форма обратной связи',
    contactHours: 'Часы работы: Вс–Чт 09:00–19:00, Пт 09:00–12:00.',
  },
  fr: {
    title: 'À Propos de LS Immobilier',
    subtitle: 'Qui sommes-nous et comment nous travaillons',
    whoTitle: 'Qui Sommes-Nous',
    whoPara: 'LS Immobilier a été fondée en 2019 par Shlomy Limor. L\'agence est spécialisée dans les biens commerciaux et résidentiels en Israël et accompagne propriétaires, locataires, acheteurs et investisseurs — de la première recherche jusqu\'à la signature du contrat.',
    founderTitle: "Qui se cache derrière LS Immobilier",
    founderName: "Shlomy Limor",
    founderText: "Agent immobilier agréé (licence 3151306) et fondateur de l'agence, spécialisé dans l'immobilier commercial, de rendement et résidentiel et la cession d'entreprises à Petah Tikva, dans le Gush Dan et le Sharon.",
    founderCta: "Découvrir Shlomy Limor (en hébreu)",
    specTitle: 'Nos Spécialités',
    specItems: [
      { bold: 'Bureaux', text: ' — Location et vente de bureaux, des petits espaces aux étages entiers en tour.' },
      { bold: 'Commerce & Retail', text: ' — Locaux commerciaux en pied d\'immeuble, centres commerciaux et boutiques.' },
      { bold: 'Entrepôts & Logistique', text: ' — Espaces de stockage, centres logistiques et industrie légère.' },
      { bold: 'Data Centers', text: ' — Espaces dédiés aux centres de données et infrastructures technologiques.' },
      { bold: 'Terrains & Foncier', text: ' — Terrains à bâtir, agricoles, d\'investissement et de développement.' },
      { bold: 'Résidentiel', text: ' — Appartements et penthouses à la vente et à la location.' },
      { bold: 'Cession d\'entreprises', text: ' — Accompagnement discret dans la vente d\'entreprises actives, y compris le transfert des droits de bail.' },
    ],
    howTitle: 'Comment Nous Travaillons',
    howItems: [
      { bold: 'Information précise', text: ' — Chaque bien est vérifié avant publication : superficie, prix et statut juridique de base.' },
      { bold: 'Disponibilité', text: ' — Réponse rapide à chaque demande, par téléphone, WhatsApp ou e-mail.' },
      { bold: 'Accompagnement personnalisé', text: ' — Visites, négociation et suivi jusqu\'à la signature.' },
      { bold: 'Transparence', text: ' — Les honoraires et engagements sont définis à l\'avance dans un mandat signé, conformément à la loi.' },
    ],
    contactTitle: 'Contactez-Nous',
    contactPara: 'Vous cherchez un bien ou souhaitez en vendre un ? Nous serions ravis d\'échanger :',
    contactPhone: 'Shlomy Limor',
    contactEmail: 'E-mail',
    contactForm: 'Formulaire de contact en ligne',
    contactHours: 'Horaires : Dim–Jeu 09:00–19:00, Ven 09:00–12:00.',
  },
}

const BASE = 'https://www.nadlannow.co.il'

const HOME_LABEL: Record<string, string> = { he: 'דף הבית', en: 'Home', fr: 'Accueil', ru: 'Главная' }

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const c = CONTENT[locale] ?? CONTENT.he
  const phone = process.env.NEXT_PUBLIC_COMPANY_PHONE || '055-2702800'
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'info@nadlannow.co.il'

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: HOME_LABEL[locale] ?? HOME_LABEL.he, item: `${BASE}/${locale}` },
      { '@type': 'ListItem', position: 2, name: c.title },
    ],
  }

  // Ties this page to the organization entity (layout) and its founder (personal page)
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${BASE}/${locale}/about`,
    name: c.title,
    inLanguage: locale,
    mainEntity: { '@id': `${BASE}/#organization` },
  }

  return (
    <LegalPage title={c.title} subtitle={c.subtitle}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <h2>{c.whoTitle}</h2>
      <p>{c.whoPara}</p>

      <h2>{c.founderTitle}</h2>
      <div className="not-prose flex flex-col sm:flex-row items-center sm:items-start gap-5 rounded-2xl p-5 mb-4" style={{ background: '#f4f8fd', border: '1px solid #dde8f5' }}>
        <div aria-hidden="true" className="relative shrink-0 w-28 h-28 rounded-2xl overflow-hidden ring-4 ring-[#C9A227]/60 bg-slate-200">
          <span className="absolute inset-0 bg-no-repeat" style={{ backgroundImage: 'url(/shlomy-limor.webp)', backgroundSize: '165%', backgroundPosition: '50% 5%' }} />
        </div>
        <div className="text-center sm:text-start">
          <h3 className="text-xl font-extrabold text-slate-900 mb-1">{c.founderName}</h3>
          <p>{c.founderText}</p>
          <Link href="/shlomy-limor" locale="he" className="inline-flex items-center min-h-11 px-5 rounded-xl font-bold !text-white !no-underline" style={{ background: 'linear-gradient(135deg, #0077B6, #023E8A)' }}>
            {c.founderCta}
          </Link>
        </div>
      </div>

      <h2>{c.specTitle}</h2>
      <ul>
        {c.specItems.map(item => (
          <li key={item.bold}><strong>{item.bold}</strong>{item.text}</li>
        ))}
      </ul>

      <h2>{c.howTitle}</h2>
      <ul>
        {c.howItems.map(item => (
          <li key={item.bold}><strong>{item.bold}</strong>{item.text}</li>
        ))}
      </ul>

      <h2>{c.contactTitle}</h2>
      <p>{c.contactPara}</p>
      <ul>
        <li><Link href="/shlomy-limor" locale="he">{c.contactPhone}</Link>: <a href="tel:0552702800">055-2702800</a></li>
        <li>{c.contactEmail}: <a href={`mailto:${email}`}>{email}</a></li>
        <li><Link href="/contact">{c.contactForm}</Link></li>
      </ul>
      <p>{c.contactHours}</p>
    </LegalPage>
  )
}
