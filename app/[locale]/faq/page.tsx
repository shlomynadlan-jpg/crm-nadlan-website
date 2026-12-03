import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import LegalPage from '@/components/LegalPage'
import { buildSeo } from '@/lib/alternates'
import { SERVICE_AREAS } from '@/lib/cities'
import { tr } from '@/lib/terms'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const titles: Record<string, string> = {
    he: 'שאלות נפוצות',
    en: 'FAQ',
    fr: 'FAQ',
    ru: 'Часто задаваемые вопросы',
  }
  const descs: Record<string, string> = {
    he: 'תשובות לשאלות נפוצות על תיווך נדל"ן מסחרי ומגורים: עמלות, שטחים, תהליך העסקה ועוד.',
    en: 'Answers to frequently asked questions about commercial and residential real estate: fees, areas, the transaction process, and more.',
    fr: 'Réponses aux questions fréquentes sur l\'immobilier commercial et résidentiel : honoraires, surfaces, processus de transaction et plus.',
    ru: 'Ответы на часто задаваемые вопросы о коммерческой и жилой недвижимости: комиссии, площади, процесс сделки и многое другое.',
  }
  return {
    title: titles[locale] ?? titles.he,
    description: descs[locale] ?? descs.he,
    ...buildSeo('/faq', locale),
  }
}

type FAQ = { q: string; a: string }

// Areas come from SERVICE_AREAS (same list as the JSON-LD and personal page), translated via lib/terms.
const areas = (locale: string) => SERVICE_AREAS.map(c => tr(c, locale)).join(', ')

// Each question has one home: deal-length / office checklist → office service page; rent-vs-buy / equity → investor page.
// No figures that we cannot back up (arnona, management fees, load factor vary by building and city).
const FAQS: Record<string, FAQ[]> = {
  he: [
    { q: 'כמה עולה עמלת תיווך על נכס מסחרי?', a: 'בעסקאות שכירות מסחריות מקובלת עמלה בגובה דמי שכירות של חודש אחד בתוספת מע"מ, ובעסקאות מכר — אחוז ממחיר העסקה (מקובל 1%–2% בתוספת מע"מ). העמלה נקבעת מראש ונחתמת בהזמנת שירותי תיווך לפני תחילת העבודה.' },
    { q: 'מי משלם דמי תיווך בשכירות מסחרית — השוכר או המשכיר?', a: 'מי שהזמין את שירותי התיווך. לפעמים זה השוכר, לפעמים בעל הנכס ולפעמים שניהם, כל אחד על הצד שלו. זה נקבע מראש וכתוב בהזמנת שירותי התיווך, כך שאין הפתעות בסוף.' },
    { q: 'מה זה הזמנת שירותי תיווך?', a: 'הזמנת שירותי תיווך היא מסמך חוקי שמגדיר את שכר הטרחה ותנאי העבודה. לפי חוק המתווכים, מתווך אינו זכאי לעמלה ללא הזמנה חתומה. אנחנו חותמים עליה בתחילת העבודה המשותפת — שקיפות מלאה.' },
    { q: 'מה ההבדל בין שטח ברוטו לשטח נטו, ומה זה מקדם העמסה?', a: 'שטח נטו הוא השטח שבפועל בתוך קירות הנכס. שטח ברוטו כולל גם חלק יחסי בשטחים המשותפים — לובי, מסדרונות, ממ"ד וכדומה. ההפרש ביניהם נקרא מקדם העמסה, והוא משתנה מאוד מבניין לבניין, בדרך כלל גבוה יותר במגדלים עם לובי ושטחים משותפים גדולים. דמי השכירות מחושבים בדרך כלל לפי ברוטו, ולכן כדאי להשוות בין נכסים לפי העלות למ"ר נטו.' },
    { q: 'מה הם דמי ניהול ומה הם כוללים?', a: 'דמי ניהול הם תשלום חודשי נוסף לשכר הדירה, שמכסה ניקיון, אבטחה, תחזוקת הבניין ותאורת השטחים המשותפים. הם מחושבים בדרך כלל לפי מ"ר ומשתנים מאוד בין בניינים, כך שבבניין עם הרבה שירותים הם מוסיפים סכום משמעותי לעלות החודשית. בדקו מה בדיוק כלול לפני החתימה.' },
    { q: 'כמה עולה ארנונה לנכס מסחרי?', a: 'הארנונה נקבעת בצו הארנונה של כל עירייה, לפי סוג הנכס, האזור והשטח, ולכן היא שונה מאוד בין ערים ואפילו בין רחובות. בקשו את נתוני הארנונה בפועל של הנכס, ולא הערכה כללית.' },
    { q: 'האם משלמים מע"מ על שכירות מסחרית?', a: 'כן. על שכירות של נכס מסחרי חל מע"מ, והמחיר המפורסם הוא בדרך כלל לפני מע"מ. האופן שבו מדווחים ומקזזים את המע"מ תלוי במעמד של בעל הנכס ושל השוכר, ולכן כדאי לבדוק עם רואה החשבון שלכם.' },
    { q: 'איזו ערבות דורשים בשכירות משרד?', a: 'בדרך כלל ערבות בנקאית או פיקדון בגובה כמה חודשי שכירות, ולעיתים גם ערבות אישית. הגובה נקבע במשא ומתן ותלוי בגודל העסק, בתקופת השכירות ובהשקעה של בעל הנכס בהתאמות.' },
    { q: 'מה ההבדל בין משרד במעטפת למשרד בגמר מלא?', a: 'משרד במעטפת מגיע בלי חלוקה פנימית ובלי גמר, והשוכר בונה אותו לפי הצרכים שלו. משרד בגמר מלא מוכן לכניסה, עם חלוקה, ריצוף, תאורה ומיזוג. במעטפת יש יותר גמישות אבל גם השקעה וזמן, ולעיתים בעל הנכס משתתף בעלות ההתאמות — זה נושא למשא ומתן.' },
    { q: 'מה זה תקופת אופציה בחוזה שכירות?', a: 'אופציה היא זכות של השוכר להאריך את השכירות לתקופה נוספת, בתנאים שנקבעו מראש בחוזה, בדרך כלל עם עדכון מחיר. היא נותנת לעסק יציבות. חשוב לבדוק עד מתי ובאיזו דרך צריך להודיע על מימוש האופציה.' },
    { q: 'אפשר לפתוח עסק בנכס שלא מיועד לשימוש הזה?', a: 'לא מומלץ. לכל נכס יש שימוש מותר לפי ההיתר והתוכנית החלה עליו. פעילות אחרת מחייבת היתר לשימוש חורג, ובלעדיו ייתכן שלא תקבלו רישיון עסק. בדקו את השימוש המותר מול העירייה לפני החתימה.' },
    { q: 'האם צריך עורך דין בעסקת נדל"ן מסחרי?', a: 'כן, מומלץ מאוד. עורך דין מטעמכם — לא מטעם הצד השני — יבדוק את החוזה ואת מצב הזכויות בנכס, ויגן על האינטרסים שלכם. בעסקאות מכר זה מקובל בכל עסקה. במידת הצורך כדאי להיעזר גם בשמאי מקרקעין, ונשמח להפנות לאנשי מקצוע שאנחנו עובדים איתם.' },
    { q: 'אני בעל נכס — איך מפרסמים אצלכם?', a: 'יוצרים קשר בטלפון 055-2702800 או דרך טופס באתר. ניפגש בנכס, נאסוף נתונים ותמונות, נחתום על הזמנת שירות — והנכס יעלה לאתר.' },
    { q: 'באילו אזורים אתם פועלים?', a: `עיקר הפעילות שלנו במרכז הארץ: ${areas('he')}. בנוסף, אנחנו מטפלים בנכסים בכל רחבי הארץ כאשר יש בקשה מיוחדת.` },
    { q: 'האם אתם עובדים עם מתווכים אחרים?', a: 'בהחלט. אנחנו עובדים בשיתוף פעולה מלא עם מתווכים וחברות נדל"ן נוספות. שת"פ בין מתווכים מביא ללקוח יותר אפשרויות ומזרז את מציאת הנכס המתאים.' },
    { q: 'מה ההבדל בין נכס מסחרי לנכס מגורים?', a: 'נכס מסחרי מיועד לשימוש עסקי (משרד, חנות, מחסן) ופועל תחת כללי תכנון ובנייה שונים, ארנונה גבוהה יותר ורישוי עסק לפי שימוש. גם המימון שונה — ערבויות גבוהות יותר ואחוז מימון נמוך יותר מהבנק. אנחנו מתמחים בשניהם.' },
  ],
  en: [
    { q: 'How much is the brokerage fee for a commercial property?', a: 'For commercial rental deals, the standard fee is one month\'s rent plus VAT. For sales, it\'s a percentage of the deal price (typically 1%–2% plus VAT). The exact fee is agreed upfront and signed in a brokerage order before work begins.' },
    { q: 'Who pays the brokerage fee on a commercial lease — the tenant or the landlord?', a: 'Whoever ordered the brokerage services. Sometimes it\'s the tenant, sometimes the owner, and sometimes both, each for their own side. This is agreed upfront and written in the brokerage order, so there are no surprises at the end.' },
    { q: 'What is a brokerage order (brokerage agreement)?', a: 'A brokerage order is a legal document defining the fee and scope of work. Under Israeli law, a broker is not entitled to any fee without a signed brokerage order. We sign it at the start of every engagement — full transparency from day one.' },
    { q: 'What\'s the difference between gross and net area, and what is a load factor?', a: 'Net area is the actual space inside the property walls. Gross area also includes a proportional share of common areas — lobby, corridors, safe room, etc. The difference is called the load factor, and it varies a lot between buildings — usually higher in towers with large lobbies and common areas. Since rent is usually charged on gross area, compare properties by cost per net sqm.' },
    { q: 'What are management fees and what do they cover?', a: 'Management fees are a monthly charge on top of rent, covering cleaning, security, building maintenance and common-area lighting. They are usually charged per sqm and vary a lot between buildings, so in a full-service building they add a significant amount to the monthly cost. Check exactly what is included before signing.' },
    { q: 'How much is municipal tax (arnona) on a commercial property?', a: 'Arnona is set by each municipality\'s tax order, by property type, zone and size, so it differs a lot between cities and even between streets. Ask for the property\'s actual arnona figures, not a general estimate.' },
    { q: 'Is VAT charged on commercial rent?', a: 'Yes. VAT applies to commercial rent, and the advertised price is usually before VAT. How VAT is reported and offset depends on the status of the owner and the tenant, so check with your accountant.' },
    { q: 'What guarantee is required to rent an office?', a: 'Usually a bank guarantee or deposit worth several months of rent, and sometimes a personal guarantee. The amount is negotiated and depends on the size of the business, the lease term and the owner\'s investment in fit-out.' },
    { q: 'What\'s the difference between a shell office and a fully finished office?', a: 'A shell office comes without internal partitions or finishes, and the tenant builds it to their needs. A fully finished office is ready to move in, with partitions, flooring, lighting and air conditioning. A shell gives more flexibility but takes investment and time; sometimes the owner contributes to the fit-out — that is part of the negotiation.' },
    { q: 'What is an option period in a lease?', a: 'An option is the tenant\'s right to extend the lease for another period on terms set in advance in the contract, usually with a price update. It gives the business stability. Check by when and how you must give notice to exercise it.' },
    { q: 'Can I run a business in a property not zoned for that use?', a: 'Not recommended. Every property has a permitted use under its permit and the applicable plan. Any other activity needs a deviation-of-use permit, and without it you may not get a business licence. Check the permitted use with the municipality before signing.' },
    { q: 'Do I need a lawyer for a commercial property deal?', a: 'Yes, strongly recommended. Your own lawyer — not the other side\'s — reviews the contract and the property\'s title, and protects your interests. In purchases this is standard practice in every deal. An appraiser can help when needed, and we\'re happy to refer professionals we work with.' },
    { q: 'I\'m a property owner — how do I list with you?', a: 'Contact us by phone at 055-2702800 or via a form on the website. We\'ll visit the property, gather details and photos, sign a brokerage order — and the property will go live on the site.' },
    { q: 'Which areas do you cover?', a: `Our main activity is in central Israel: ${areas('en')}. We also handle properties across the country when there is a special request.` },
    { q: 'Do you work with other brokers?', a: 'Absolutely. We work in full cooperation with other brokers and real estate companies. Collaboration between brokers gives the client more options and speeds up finding the right property.' },
    { q: 'What\'s the difference between commercial and residential property?', a: 'Commercial property is meant for business use (office, shop, warehouse) and works under different planning rules, higher municipal tax and business licensing by use. Financing differs too — higher guarantees and a lower loan-to-value from the bank. We specialise in both.' },
  ],
  fr: [
    { q: 'Combien coûtent les honoraires de courtage pour un bien commercial ?', a: 'Pour les locations commerciales, les honoraires standards sont d\'un mois de loyer plus TVA. Pour les ventes, il s\'agit d\'un pourcentage du prix (généralement 1 % à 2 % plus TVA). Le montant exact est convenu à l\'avance et signé dans un mandat de courtage avant le début du travail.' },
    { q: 'Qui paie les honoraires dans une location commerciale — le locataire ou le propriétaire ?', a: 'Celui qui a commandé les services de courtage. Parfois le locataire, parfois le propriétaire, et parfois les deux, chacun pour sa partie. C\'est convenu à l\'avance et écrit dans le mandat, sans surprise à la fin.' },
    { q: 'Qu\'est-ce qu\'un mandat de courtage ?', a: 'Le mandat de courtage est un document légal définissant les honoraires et le périmètre de la mission. Selon la loi israélienne, un agent n\'a droit à aucune commission sans mandat signé. Nous le signons au début de chaque collaboration — transparence totale dès le premier jour.' },
    { q: 'Quelle est la différence entre surface brute et nette, et qu\'est-ce que le coefficient de surface ?', a: 'La surface nette est l\'espace effectif à l\'intérieur des murs du bien. La surface brute inclut aussi une part des parties communes — hall, couloirs, abri, etc. L\'écart s\'appelle le coefficient de surface ; il varie beaucoup d\'un immeuble à l\'autre, généralement plus élevé dans les tours avec de grands halls. Le loyer étant calculé sur la surface brute, comparez les biens au coût par m² net.' },
    { q: 'Que sont les charges de gestion et que couvrent-elles ?', a: 'Les charges de gestion sont un paiement mensuel en plus du loyer, couvrant le nettoyage, la sécurité, l\'entretien du bâtiment et l\'éclairage des parties communes. Elles sont généralement calculées au m² et varient beaucoup selon l\'immeuble ; dans un immeuble avec beaucoup de services, elles alourdissent sensiblement le coût mensuel. Vérifiez ce qui est inclus avant de signer.' },
    { q: 'Combien coûte la taxe municipale (arnona) d\'un bien commercial ?', a: 'L\'arnona est fixée par l\'arrêté fiscal de chaque municipalité, selon le type de bien, la zone et la surface ; elle varie donc beaucoup d\'une ville à l\'autre, voire d\'une rue à l\'autre. Demandez les montants réels du bien, pas une estimation générale.' },
    { q: 'La TVA s\'applique-t-elle au loyer commercial ?', a: 'Oui. La TVA s\'applique au loyer d\'un bien commercial, et le prix annoncé est généralement hors TVA. La façon de la déclarer et de la récupérer dépend du statut du propriétaire et du locataire ; vérifiez avec votre expert-comptable.' },
    { q: 'Quelle garantie est demandée pour louer un bureau ?', a: 'En général une garantie bancaire ou un dépôt équivalent à plusieurs mois de loyer, et parfois une caution personnelle. Le montant se négocie et dépend de la taille de l\'entreprise, de la durée du bail et de l\'investissement du propriétaire dans les aménagements.' },
    { q: 'Quelle différence entre un bureau brut (coque) et un bureau entièrement aménagé ?', a: 'Un bureau brut est livré sans cloisons ni finitions, et le locataire l\'aménage selon ses besoins. Un bureau aménagé est prêt à l\'emploi, avec cloisons, sol, éclairage et climatisation. Le brut offre plus de flexibilité mais demande investissement et temps ; le propriétaire participe parfois aux travaux — c\'est un point de négociation.' },
    { q: 'Qu\'est-ce qu\'une période d\'option dans un bail ?', a: 'L\'option est le droit du locataire de prolonger le bail pour une période supplémentaire, aux conditions fixées à l\'avance dans le contrat, généralement avec une révision du prix. Elle apporte de la stabilité. Vérifiez jusqu\'à quand et comment notifier l\'exercice de l\'option.' },
    { q: 'Peut-on exploiter une activité dans un bien non prévu pour cet usage ?', a: 'Ce n\'est pas recommandé. Chaque bien a un usage autorisé selon son permis et le plan applicable. Une autre activité exige un permis d\'usage dérogatoire, sans lequel vous risquez de ne pas obtenir de licence d\'exploitation. Vérifiez l\'usage autorisé auprès de la municipalité avant de signer.' },
    { q: 'Ai-je besoin d\'un avocat pour une transaction immobilière commerciale ?', a: 'Oui, fortement recommandé. Votre propre avocat — pas celui de l\'autre partie — examine le contrat et la situation juridique du bien, et protège vos intérêts. Pour un achat, c\'est la pratique dans chaque transaction. Un expert immobilier peut aider si nécessaire ; nous recommandons volontiers des professionnels avec qui nous travaillons.' },
    { q: 'Je suis propriétaire — comment publier mon bien chez vous ?', a: 'Contactez-nous au 055-2702800 ou via un formulaire du site. Nous visiterons le bien, collecterons les informations et photos, signerons un mandat — et le bien sera publié sur le site.' },
    { q: 'Dans quelles zones intervenez-vous ?', a: `Notre activité principale se situe dans le centre d'Israël : ${areas('fr')}. Nous intervenons également dans tout le pays sur demande particulière.` },
    { q: 'Travaillez-vous avec d\'autres agents immobiliers ?', a: 'Absolument. Nous travaillons en pleine collaboration avec d\'autres agents et sociétés immobilières. La coopération entre professionnels offre au client plus d\'options et accélère la recherche du bien idéal.' },
    { q: 'Quelle est la différence entre un bien commercial et un bien résidentiel ?', a: 'Un bien commercial est destiné à un usage professionnel (bureau, commerce, entrepôt) et obéit à d\'autres règles d\'urbanisme, une taxe municipale plus élevée et une licence d\'exploitation selon l\'usage. Le financement diffère aussi — garanties plus élevées et taux de financement bancaire plus bas. Nous sommes spécialisés dans les deux.' },
  ],
  ru: [
    { q: 'Сколько стоит комиссия за коммерческую недвижимость?', a: 'При аренде коммерческой недвижимости стандартная комиссия составляет один месяц арендной платы плюс НДС. При продаже — процент от цены сделки (обычно 1%–2% плюс НДС). Точная сумма согласовывается заранее и фиксируется в договоре на брокерские услуги до начала работы.' },
    { q: 'Кто платит комиссию при коммерческой аренде — арендатор или владелец?', a: 'Тот, кто заказал брокерские услуги. Иногда это арендатор, иногда владелец, а иногда обе стороны — каждая за свою часть. Это оговаривается заранее в договоре на брокерские услуги, без сюрпризов в конце.' },
    { q: 'Что такое договор на брокерские услуги?', a: 'Договор на брокерские услуги — это юридический документ, определяющий вознаграждение и объём работы. По израильскому закону брокер не имеет права на комиссию без подписанного договора. Мы подписываем его в начале каждого сотрудничества — полная прозрачность с первого дня.' },
    { q: 'В чём разница между площадью брутто и нетто и что такое коэффициент загрузки?', a: 'Площадь нетто — это фактическое пространство внутри стен объекта. Брутто включает также долю общих площадей — лобби, коридоры, защищённое помещение и т.д. Разница называется коэффициентом загрузки; он сильно различается между зданиями и обычно выше в башнях с большими лобби. Поскольку аренда обычно считается по брутто, сравнивайте объекты по стоимости за кв.м нетто.' },
    { q: 'Что такое эксплуатационные расходы и что они включают?', a: 'Это ежемесячный платёж сверх аренды, покрывающий уборку, охрану, обслуживание здания и освещение общих площадей. Обычно он считается за кв.м и сильно различается между зданиями; в здании с большим количеством услуг он заметно увеличивает ежемесячные расходы. Проверьте, что именно включено, до подписания.' },
    { q: 'Сколько стоит муниципальный налог (арнона) на коммерческий объект?', a: 'Арнона устанавливается налоговым постановлением каждой муниципалитета — по типу объекта, зоне и площади, поэтому она сильно различается между городами и даже улицами. Запрашивайте реальные данные арноны по объекту, а не общую оценку.' },
    { q: 'Облагается ли коммерческая аренда НДС?', a: 'Да. Коммерческая аренда облагается НДС, и объявленная цена обычно указана без НДС. Порядок отчётности и зачёта НДС зависит от статуса владельца и арендатора — уточните у своего бухгалтера.' },
    { q: 'Какую гарантию требуют при аренде офиса?', a: 'Обычно банковскую гарантию или депозит в размере нескольких месяцев аренды, иногда и личное поручительство. Размер обсуждается в переговорах и зависит от размера бизнеса, срока аренды и вложений владельца в отделку.' },
    { q: 'В чём разница между офисом «в коробке» и офисом с полной отделкой?', a: 'Офис «в коробке» сдаётся без перегородок и отделки, и арендатор обустраивает его под себя. Офис с полной отделкой готов к въезду — с перегородками, полом, освещением и кондиционированием. «Коробка» даёт больше гибкости, но требует вложений и времени; иногда владелец участвует в расходах на отделку — это предмет переговоров.' },
    { q: 'Что такое опцион в договоре аренды?', a: 'Опцион — это право арендатора продлить аренду на дополнительный срок на условиях, заранее прописанных в договоре, обычно с пересмотром цены. Он даёт бизнесу стабильность. Проверьте, до какого срока и каким образом нужно уведомить об использовании опциона.' },
    { q: 'Можно ли открыть бизнес в помещении, не предназначенном для такого использования?', a: 'Не рекомендуется. У каждого объекта есть разрешённое использование по разрешению на строительство и действующему плану. Другая деятельность требует разрешения на отклоняющееся использование, без которого вы можете не получить лицензию на бизнес. Проверьте разрешённое использование в муниципалитете до подписания.' },
    { q: 'Нужен ли адвокат при сделке с коммерческой недвижимостью?', a: 'Да, настоятельно рекомендуется. Ваш собственный адвокат — не другой стороны — проверит договор и права на объект и защитит ваши интересы. При покупке это стандартная практика в каждой сделке. При необходимости поможет и оценщик; мы с удовольствием порекомендуем специалистов, с которыми работаем.' },
    { q: 'Я владелец объекта — как разместить его у вас?', a: 'Свяжитесь с нами по телефону 055-2702800 или через форму на сайте. Мы посетим объект, соберём данные и фотографии, подпишем договор — и объект появится на сайте.' },
    { q: 'В каких районах вы работаете?', a: `Основная деятельность — в центре Израиля: ${areas('ru')}. Также работаем по всей стране при наличии специального запроса.` },
    { q: 'Работаете ли вы с другими брокерами?', a: 'Абсолютно. Мы работаем в полном сотрудничестве с другими брокерами и компаниями по недвижимости. Сотрудничество между специалистами даёт клиенту больше вариантов и ускоряет поиск подходящего объекта.' },
    { q: 'В чём разница между коммерческой и жилой недвижимостью?', a: 'Коммерческая недвижимость предназначена для бизнеса (офис, магазин, склад) и работает по другим правилам планирования, с более высоким муниципальным налогом и бизнес-лицензиями. Финансирование тоже отличается — более высокие гарантии и меньший процент кредитования. Мы специализируемся на обоих типах.' },
  ],
}

const ctaText: Record<string, { text: string; link: string }> = {
  he: { text: 'לא מצאתם תשובה? ', link: 'דברו איתנו' },
  en: { text: "Didn't find your answer? ", link: 'Talk to us' },
  fr: { text: "Vous n'avez pas trouvé votre réponse ? ", link: 'Parlez-nous' },
  ru: { text: 'Не нашли ответ? ', link: 'Свяжитесь с нами' },
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const faqs = FAQS[locale] ?? FAQS.he
  const cta = ctaText[locale] ?? ctaText.he

  const titles: Record<string, { title: string; subtitle: string }> = {
    he: { title: 'שאלות נפוצות', subtitle: 'כל מה שרציתם לדעת על תיווך נדל"ן' },
    en: { title: 'Frequently Asked Questions', subtitle: 'Everything you wanted to know about real estate brokerage' },
    fr: { title: 'Questions Fréquentes', subtitle: 'Tout ce que vous vouliez savoir sur le courtage immobilier' },
    ru: { title: 'Часто задаваемые вопросы', subtitle: 'Всё, что вы хотели знать о брокерских услугах в сфере недвижимости' },
  }
  const { title, subtitle } = titles[locale] ?? titles.he

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const homeLabels: Record<string, string> = { he: 'דף הבית', en: 'Home', fr: 'Accueil', ru: 'Главная' }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: homeLabels[locale] ?? homeLabels.he, item: `https://www.nadlannow.co.il/${locale}` },
      { '@type': 'ListItem', position: 2, name: title },
    ],
  }

  return (
    <LegalPage title={title} subtitle={subtitle}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqs.map(f => (
        <section key={f.q}>
          <h2>{f.q}</h2>
          <p>{f.a}</p>
        </section>
      ))}
      <p>
        {cta.text}<Link href="/contact">{cta.link}</Link>
      </p>
    </LegalPage>
  )
}
