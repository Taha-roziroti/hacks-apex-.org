import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { PRODUCT_BASE, SITE_DOMAIN, SUPPORT_EMAIL } from '../config/site';
import { PLACEHOLDER_COPY, SITE_ROUTES } from '../data/placeholders';

/** Product detail routes (distinct from PRODUCT_BASE redirects). */
const catalogBase = '/';

const featureBento = [
  'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
  'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-2',
  'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-2',
  'sm:col-span-2 lg:col-span-4 lg:col-start-1 lg:row-start-3',
  'sm:col-span-2 lg:col-span-4 lg:col-start-5 lg:row-start-3',
  'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-3',
  'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-4',
  'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-4',
] as const;

function featureShot(
  index: number,
  title: string,
  subtitle: string,
  desc: string,
  bullets: [string, string, string],
  tags: [string, string],
) {
  return { title, subtitle, desc, bullets, tags, bento: featureBento[index]! };
}

export const en: Translations = {
  site: {
    name: PLACEHOLDER_COPY.siteName,
    domain: SITE_DOMAIN,
    title: PLACEHOLDER_COPY.title,
    description: PLACEHOLDER_COPY.subtitle,
    discord: PRIMARY_CHECKOUT_PATH,
  },
  nav: [
    { href: '/', label: 'Apex software' },
    { href: '/apex-legends-cloud-dma/', label: 'Cloud DMA' },
    { href: '/apex-legends-hwid-spoofer/', label: 'HWID Spoofer' },
    { href: '/apex-legends-skin-changer/', label: 'Skin Changer' },
    { href: '/apex-legends-game-accounts/', label: 'Game Accounts' },
  ],
  hero: {
    status: 'US · PC',
    eyebrow: 'Apex Legends',
    titleLine1: 'Apex Hacks',
    titleLine2: 'Cheats and add-ons for PC. Use the nav to read each product, then checkout.',
    subtitle: '',
    ctaPrimary: 'Open checkout',
    ctaDiscord: 'Browse guides',
    modesLabel: 'Play modes',
    modes: ['[Mode label one]', '[Mode label two]'],
    metrics: [
      { label: 'Products', strong: '5' },
      { label: 'Updates', strong: 'Yes' },
      { label: 'Support', strong: '24/7' },
      { label: 'Guides', strong: 'Free' },
    ],
  },
  features: {
    eyebrow: '[Section eyebrow]',
    title: '[Section title] Features',
    subtitle: '[Section paragraph] Feature grid placeholder summary.',
    items: [
      featureShot(
        0,
        '[Card title]',
        '[Card subtitle]',
        '[Card paragraph]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        1,
        '[Card title two]',
        '[Card subtitle two]',
        '[Card paragraph two]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        2,
        '[Card title three]',
        '[Card subtitle three]',
        '[Card paragraph three]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        3,
        '[Card title four]',
        '[Card subtitle four]',
        '[Card paragraph four]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        4,
        '[Card title five]',
        '[Card subtitle five]',
        '[Card paragraph five]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        5,
        '[Card title six]',
        '[Card subtitle six]',
        '[Card paragraph six]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        6,
        '[Card title seven]',
        '[Card subtitle seven]',
        '[Card paragraph seven]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
      featureShot(
        7,
        '[Card title eight]',
        '[Card subtitle eight]',
        '[Card paragraph eight]',
        ['[Bullet one]', '[Bullet two]', '[Bullet three]'],
        ['[Tag one]', '[Tag two]'],
      ),
    ],
  },
  whyUs: {
    eyebrow: '[Section eyebrow]',
    title: '[Section title] Comparison',
    subtitle: '[Section paragraph] Comparison table placeholder summary.',
    usLabel: '[Column label]',
    otherLabel: '[Column label two]',
    rows: [
      { title: '[Row title]', desc: '[Row paragraph]' },
      { title: '[Row title two]', desc: '[Row paragraph two]' },
      { title: '[Row title three]', desc: '[Row paragraph three]' },
      { title: '[Row title four]', desc: '[Row paragraph four]' },
    ],
    metrics: [
      { value: '[Value]', title: '[Metric title]', desc: '[Metric paragraph]' },
      { value: '[Value two]', title: '[Metric title two]', desc: '[Metric paragraph two]' },
      { value: '[Value three]', title: '[Metric title three]', desc: '[Metric paragraph three]' },
    ],
  },
  setup: {
    eyebrow: '[Section eyebrow]',
    titleLead: '[Section title lead]',
    titleHighlight: '[Section title highlight]',
    intro: '[Section paragraph] Setup steps placeholder intro.',
    ctaPrimary: '[Button label]',
    ctaSecondary: '[Button label two]',
    ctaPrimaryHref: '/go/',
    ctaSecondaryHref: '/apex-legends-cloud-dma/',
    steps: [
      { step: '[Step label]', title: '[Step title]', desc: '[Step paragraph]' },
      { step: '[Step label two]', title: '[Step title two]', desc: '[Step paragraph two]' },
      { step: '[Step label three]', title: '[Step title three]', desc: '[Step paragraph three]' },
    ],
  },
  compatibility: {
    eyebrow: '[Section eyebrow]',
    title: '[Section title] Compatibility',
    subtitle: '[Section paragraph] Compatibility list placeholder summary.',
    items: [
      'Windows 10',
      'Windows 11',
      'HVCI on',
      'Core Isolation on',
      'TPM on',
      'Secure Boot on',
      'Hyper-V on one PC',
      '8 GB RAM minimum',
    ],
  },
  cheats: {
    eyebrow: 'Tiers',
    title: 'Core product card',
    subtitle: 'Primary SKU shown on product detail templates.',
    viewAll: 'View tiers',
    explore: 'Explore',
    items: [
      {
        tier: 'Core',
        name: PLACEHOLDER_COPY.productName,
        title: PLACEHOLDER_COPY.productName,
        desc: '[Card paragraph] Placeholder description for the core catalog tier.',
        features: [
          '[Bullet one] Placeholder feature line',
          '[Bullet two] Placeholder feature line',
          'Checkout via the /go/ hub',
          'Discord patch announcements',
        ],
        more: 0,
        href: '/',
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Catalog',
    title: '[Section title] Catalog utilities',
    subtitle: 'All five SKUs we sell—each with its own product page before checkout.',
    viewAll: 'Open checkout hub',
    get: 'Get',
    explore: 'Explore',
    items: [
      {
        category: 'Core',
        title: PLACEHOLDER_COPY.productName,
        subtitle: 'Private PC software',
        desc: 'ESP, aimbot, and recoil modules with Discord delivery.',
        features: ['Named ESP groups', 'Advanced Aimbot', 'No Recoil', '24/7 support'],
        more: 0,
        href: SITE_ROUTES.home,
      },
      {
        category: 'Add-on',
        title: 'Cloud DMA',
        subtitle: 'Hyper-V stack',
        desc: 'Single-PC Cloud DMA infrastructure required on supported builds.',
        features: ['Firmware checklist', 'Hyper-V role', 'Encrypted activation', 'Forum thread'],
        more: 0,
        href: SITE_ROUTES.cloudDma,
      },
      {
        category: 'Utility',
        title: 'HWID Spoofer',
        subtitle: 'Hardware cleaner',
        desc: 'Published identifier fields, TPM 2.0 support, and compatibility table.',
        features: ['Disk and MAC fields', 'GPU IDs', 'Cleaner included', 'Forum thread'],
        more: 0,
        href: SITE_ROUTES.hwidSpoofer,
      },
      {
        category: 'Cosmetic',
        title: 'Skin Changer',
        subtitle: 'Visual utility',
        desc: 'Cosmetic-only client listed separately from combat modules.',
        features: ['Weapon skins', 'Legend previews', 'Patch notes', 'Discord alerts'],
        more: 0,
        href: SITE_ROUTES.skinChanger,
      },
      {
        category: 'Accounts',
        title: 'Game Accounts',
        subtitle: 'Credential SKU',
        desc: 'Account delivery with handoff support window stated on checkout.',
        features: ['Platform line item', 'Delivery channel', 'EA policy reminder', 'Support inbox'],
        more: 0,
        href: SITE_ROUTES.gameAccounts,
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Field notes',
    subtitle: 'Setup, ESP, and anti-cheat guides for PC shoppers.',
    latestTitle: 'Latest articles',
    latestSubtitle: 'Filters and sort controls remain functional.',
    filterAll: 'All',
    sortLabel: 'Sort',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    sortShortRead: 'Short read',
    sortLongRead: 'Long read',
    emptyFilter: 'No articles yet.',
    viewAll: 'View all guides',
    read: 'Read',
    items: [],
  },
  toolkit: {
    eyebrow: 'Toolkit',
    title: 'Module groups',
    subtitle: 'Grouped settings panels for future articles.',
    items: [
      { num: '01', label: '[Toolkit label]', title: '[Card title]', desc: '[Card paragraph]' },
      { num: '02', label: '[Toolkit label two]', title: '[Card title two]', desc: '[Card paragraph two]' },
      { num: '03', label: '[Toolkit label three]', title: '[Card title three]', desc: '[Card paragraph three]' },
    ],
  },
  workflow: {
    eyebrow: 'Workflow',
    badge: '4 steps',
    titleBefore: 'Read, compare, then',
    titleHighlight: 'open the vendor page',
    subtitle: 'Four checks. Duration and payment stay on the vendor site.',
    ctaLabel: 'Open checkout hub',
    ctaHref: PRIMARY_CHECKOUT_PATH,
    ctaSecondary: 'Read the single-PC notes',
    ctaSecondaryHref: '/apex-legends-cloud-dma/',
    items: [
      {
        num: '01',
        phase: 'Review',
        title: 'Read the listed features',
        desc: 'ESP groups and aimbot rows are described on their own pages.',
      },
      {
        num: '02',
        phase: 'Compare',
        title: 'Read Apex guides and forum threads',
        desc: 'Anti-cheat explainers, Cloud DMA notes, and moderated discussions live under /blog/ and /forum/.',
      },
      {
        num: '03',
        phase: 'Decide',
        title: 'Check Windows and Hyper-V',
        desc: 'The requirements page collects the PC lines before you open checkout.',
      },
      {
        num: '04',
        phase: 'Pay',
        title: 'Open checkout for your product',
        desc: 'This site links to checkout. Billing and entitlement details are handled there.',
      },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Publisher notes',
    items: [
      { num: '01', title: '[Note title]', desc: '[Note paragraph]' },
      { num: '02', title: '[Note title two]', desc: '[Note paragraph two]' },
      { num: '03', title: '[Note title three]', desc: '[Note paragraph three]' },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: 'Help before and after checkout',
    subtitle: 'Self-service links first, then email for order-specific issues.',
    channels: [
      {
        icon: 'users',
        title: 'Checkout hub',
        desc: 'Pick Apex software or Cloud DMA before the vendor checkout page.',
        linkLabel: 'Open checkout hub',
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        icon: 'headphones',
        title: 'Email',
        desc: 'Order email, receipts, and license delivery questions.',
        linkLabel: SUPPORT_EMAIL,
        href: `mailto:${SUPPORT_EMAIL}`,
      },
      {
        icon: 'navFaq',
        title: 'Guides hub',
        desc: 'Javelin, ban risk, ESP, aimbot, and Cloud DMA explainers.',
        linkLabel: 'Browse guides',
        href: '/blog/',
      },
      {
        icon: 'clock',
        title: 'Cloud DMA',
        desc: 'Hyper-V, firmware, and separate GREENWARD, Static Server, and AWS dependencies.',
        linkLabel: 'Cloud DMA requirements',
        href: '/apex-legends-cloud-dma/',
      },
    ],
    ticketTitle: 'Include in tickets',
    ticketItems: [
      { title: 'Order email', desc: 'The address used when you pay and any receipt ID you received.' },
      { title: '[Field label] Product name', desc: '[Field help] Placeholder list of catalog SKUs.' },
      { title: 'Windows build', desc: 'OS version, client install path, and a short description of the error text.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Common pre-purchase questions',
    subtitle: 'Short answers; the full list lives on the FAQ route.',
    items: [
      {
        num: '01',
        q: '[FAQ question]',
        a: '[FAQ answer]',
      },
      {
        num: '02',
        q: '[FAQ question two]',
        a: '[FAQ answer two]',
      },
      {
        num: '03',
        q: '[FAQ question three]',
        a: '[FAQ answer three]',
      },
    ],
  },
  footer: {
    explore: 'Explore',
    tagline: 'United States PC research on Apex Legends software, Cloud DMA requirements, and account risks.',
    exploreLinks: [
      { href: '/', label: 'Apex Legends hacks', ariaLabel: 'Apex Legends software homepage' },
      { href: '/apex-legends-cloud-dma/', label: 'Cloud DMA', ariaLabel: 'Cloud DMA for Apex Legends' },
      { href: '/apex-legends-cheats-review/', label: 'Cheats review', ariaLabel: 'Apex Legends cheats review' },
      { href: '/blog/', label: 'Guides', ariaLabel: 'Apex Legends guides' },
      { href: '/forum/', label: 'Forum', ariaLabel: 'Apex Legends community forum' },
    ],
    support: 'Support',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
    about: 'About',
  },
  legalPages: {
    about: {
      title: `About ${PLACEHOLDER_COPY.siteName}`,
      description: `Who publishes ${SITE_DOMAIN}, what product information we list, and how to request corrections.`,
      sections: [
        {
          heading: 'Publisher',
          paragraphs: [
            `${PLACEHOLDER_COPY.siteName} publishes and sells the Apex Legends software listed on this site. We are not the game publisher.`,
            'Licenses ship after you finish payment on checkout.',
          ],
        },
        {
          heading: 'What we publish',
          paragraphs: [
            '[Section paragraph] Placeholder description of published guides and help center articles.',
            'Support articles explain Windows builds, DMA add-ons when verified, and the difference between account and hardware enforcement.',
          ],
        },
        {
          heading: 'Proof we show shoppers',
          paragraphs: [
            'Screenshot slots stay empty until a verified still exists. Alt text will describe that still, not a feature the image does not show.',
            'Checkout totals appear on our payment page, not as binding quotes in guides.',
            'When the game publisher ships a lighting or UI change, we replace stills and adjust copy instead of leaving outdated claims live.',
          ],
        },
        {
          heading: 'How guides stay independent',
          paragraphs: [
            'Navigation order follows the page list in the header.',
            'We do not accept payment to reorder feature lists or to add safety claims we do not make.',
            'We document what the screenshots show, not live detection telemetry.',
          ],
        },
        {
          heading: 'Contact and corrections',
          paragraphs: [
            `Email support@${SITE_DOMAIN} to report broken links, wrong product copy, or accessibility issues on money URLs.`,
            'License resends, HWID resets, and refunds go through the inbox printed on your receipt.',
          ],
        },
        {
          heading: 'United States shoppers',
          paragraphs: [
            'Copy targets PC players researching modules in English. Tax lines may appear on checkout based on your billing address.',
            'Checkout labeling on guides targets US readers; international shoppers should still read the terms for their jurisdiction.',
            'Support hours follow US business-day patterns.',
          ],
        },
        {
          heading: 'Publisher identity',
          paragraphs: [
            `${PLACEHOLDER_COPY.siteName} publishes product information and guides for visitors researching ${SITE_DOMAIN}.`,
            'Product updates are posted in Discord and on the pages indexed on this site.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      description: `How ${SITE_DOMAIN} handles analytics, email, and checkout sessions.`,
      sections: [
        {
          heading: 'Data collection',
          paragraphs: [
            'Anonymous analytics may record page views, referrers, and device class so we know which guides load on phones versus desktops.',
            'Support email collects only what you send: address, subject, body, and attachments you choose to include.',
            `Checkout collects order data when you pay. We do not store full card numbers on ${SITE_DOMAIN}.`,
          ],
        },
        {
          heading: 'Cookies and checkout bridges',
          paragraphs: [
            'Cookie and analytics behavior is described in the on-page notice linked from the footer.',
            'Checkout may set cookies needed to finish the order. We publish how long we keep them in this policy.',
            'We do not sell mailing lists built from support tickets or comment forms.',
          ],
        },
        {
          heading: 'Proof assets and screenshots',
          paragraphs: [
            'Showcase images under /images/showcase/ are static files with descriptive alt text; we do not embed tracking pixels inside those files.',
            'If you email a screenshot for a correction, we may store it temporarily to verify a module label before deleting the attachment.',
          ],
        },
        {
          heading: 'Guides versus checkout',
          paragraphs: [
            'Guides describe modules and requirements only; they do not quote checkout totals.',
            'Payment instruments, billing ZIP, and tax lines are collected on the checkout page.',
          ],
        },
        {
          heading: 'Your choices',
          paragraphs: [
            'You can open checkout from any product button on this site.',
            'Browser extensions and DNS filters can block analytics scripts; core guide pages remain readable without them.',
            `Email support@${SITE_DOMAIN} to request deletion of a message you sent by mistake, subject to backup retention limits.`,
          ],
        },
        {
          heading: 'Children and regional notices',
          paragraphs: [
            'This site targets adult PC shoppers researching your product modules.',
            'Visitors outside the United States should read this policy before checkout.',
          ],
        },
        {
          heading: 'FAQ-style retention',
          paragraphs: [
            'Server logs for analytics are aggregated; we do not tie anonymous page views to checkout receipts on this domain.',
            'Email threads may be kept until the correction is shipped or until you ask for deletion, whichever comes first.',
            'Our checkout may retain order IDs longer than we keep support mail—see the privacy addendum presented when you pay.',
          ],
        },
        {
          heading: 'Checkout proof we do not store',
          paragraphs: [
            `We do not cache card numbers, CVV codes, or checkout passwords on ${SITE_DOMAIN} servers.`,
            'Screenshot attachments you email for corrections are deleted after the guide is updated unless you ask us to retain them for an open ticket.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of service',
      description: `Purchase rules and limitations for visitors on ${SITE_DOMAIN}.`,
      sections: [
        {
          heading: 'Agreement',
          paragraphs: [
            'The license is delivered after you pay on checkout.',
            'You are responsible for complying with the game client terms in your region.',
            'Guides describe modules we screenshot on test rigs. Builds can change after patches.',
          ],
        },
        {
          heading: 'Checkout totals',
          paragraphs: [
            'Guide copy is not a binding quote until checkout displays the total.',
            'Optional DMA or HWID utilities bill separately when listed in your cart. Refunds follow that product’s policy.',
          ],
        },
        {
          heading: 'Refunds and chargebacks',
          paragraphs: [
            'Refund requests follow the policy tied to your checkout receipt.',
            'Opening a chargeback while a support ticket is active may pause license access until the dispute closes.',
          ],
        },
        {
          heading: 'Acceptable use of guides',
          paragraphs: [
            'Do not scrape automated traffic through checkout bridges in ways that mimic fraud checks.',
            `Do not imply ${SITE_DOMAIN} endorses ban evasion; read the support article for enforcement facts.`,
          ],
        },
        {
          heading: 'Warranty disclaimer',
          paragraphs: [
            'We provide guides “as is” without uptime guarantees for checkout links or screenshot freshness.',
            'Detection risk stays with how you play. We do not guarantee undetected play.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            `Questions about these terms go to support@${SITE_DOMAIN}. Order disputes go through the inbox on your receipt.`,
          ],
        },
        {
          heading: 'Proof on guides',
          paragraphs: [
            'Money pages pair showcase stills with feature lists; they are not invoices.',
            'Optional DMA or HWID SKUs carry separate refund windows—read the cart line before you pay.',
          ],
        },
        {
          heading: 'FAQ-style limitations',
          paragraphs: [
            'We do not guarantee every feature stays identical after a game patch. Updated notes on this site replace older copy.',
            'Screenshot proof documents a test session—it is not a warranty of future detection status.',
          ],
        },
        {
          heading: 'Checkout references in guides',
          paragraphs: [
            'Guides link to checkout; they do not display dollar amounts or billing periods.',
            'Coupons, bundles, and regional tax are applied on checkout when you pay.',
            'Optional SKUs (DMA, HWID utilities) are governed by the refund paragraph on that line item.',
          ],
        },
        {
          heading: 'Proof limits',
          paragraphs: [
            'Guide screenshots are editorial samples; they are not a service-level agreement for features or uptime.',
            'We may remove outdated claims within guides when a product update contradicts them.',
          ],
        },
        {
          heading: 'FAQ on renewals',
          paragraphs: [
            'Renewal timing is printed on the checkout receipt when applicable.',
            'Entitlement windows and patch coverage are described on the checkout line before you pay.',
          ],
        },
      ],
    },
    support: {
      title: 'Support',
      description: `Contact and setup help for ${SITE_DOMAIN} visitors.`,
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheats: 'Open checkout',
    browseCheatsMobile: 'Open checkout',
    homeAria: `${PLACEHOLDER_COPY.siteName} site header`,
    checkoutAria: 'Open checkout',
    discordAria: 'Community link',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
};