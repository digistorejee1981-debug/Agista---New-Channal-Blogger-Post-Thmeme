import { Article, CommentItem, NavItem, CategorySlug } from '../types';

export const IMAGES = {
  boardroom: '/src/assets/images/hero_boardroom_strategy_1798363266850.jpg',
  fintech: '/src/assets/images/hero_fintech_analytics_1798363269264.jpg',
  architecture: '/src/assets/images/hero_tech_architecture_1798363270321.jpg',
  marketing: '/src/assets/images/article_marketing_studio_1798363269929.jpg',
  lifestyle: '/src/assets/images/article_workspace_lifestyle_1798363271187.jpg',
  tutorials: '/src/assets/images/article_tutorials_workshop_1798363272145.jpg',
};

export const CATEGORIES: Exclude<CategorySlug, 'All'>[] = [
  'Business',
  'Technology',
  'Lifestyle',
  'Finance',
  'Digital Marketing',
  'Tutorials',
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home' },
  { label: 'About Us', pageId: 'about' },
  {
    label: 'Business',
    category: 'Business',
    dropdown: [
      { label: 'Strategy', category: 'Business', subCategory: 'Strategy' },
      { label: 'Leadership', category: 'Business', subCategory: 'Leadership' },
      { label: 'Operations', category: 'Business', subCategory: 'Operations' },
      { label: 'Market Analysis', category: 'Business', subCategory: 'Market Analysis' },
    ],
  },
  {
    label: 'Technology',
    category: 'Technology',
    dropdown: [
      { label: 'Enterprise Systems', category: 'Technology', subCategory: 'Enterprise Systems' },
      { label: 'Cloud & Architecture', category: 'Technology', subCategory: 'Cloud & Architecture' },
      { label: 'Security & Governance', category: 'Technology', subCategory: 'Security & Governance' },
    ],
  },
  { label: 'Lifestyle', category: 'Lifestyle' },
  {
    label: 'Finance',
    category: 'Finance',
    dropdown: [
      { label: 'Capital Allocation', category: 'Finance', subCategory: 'Capital Allocation' },
      { label: 'Corporate Finance', category: 'Finance', subCategory: 'Corporate Finance' },
      { label: 'Macro Outlook', category: 'Finance', subCategory: 'Macro Outlook' },
    ],
  },
  {
    label: 'Digital Marketing',
    category: 'Digital Marketing',
    dropdown: [
      { label: 'Search & Editorial SEO', category: 'Digital Marketing', subCategory: 'Search & Editorial SEO' },
      { label: 'Brand Strategy', category: 'Digital Marketing', subCategory: 'Brand Strategy' },
      { label: 'Audience Growth', category: 'Digital Marketing', subCategory: 'Audience Growth' },
    ],
  },
  { label: 'Tutorials', category: 'Tutorials' },
  { label: 'Contact Us', pageId: 'contact' },
];

export const SOCIAL_CHANNELS = [
  { id: 'facebook', name: 'Facebook', handle: '@AGISTAMagazine', followers: '84.2K', url: 'https://facebook.com' },
  { id: 'instagram', name: 'Instagram', handle: '@agista.editorial', followers: '52.6K', url: 'https://instagram.com' },
  { id: 'youtube', name: 'YouTube', handle: 'AGISTA Insights', followers: '38.9K', url: 'https://youtube.com' },
  { id: 'x', name: 'X', handle: '@AGISTABiz', followers: '61.4K', url: 'https://x.com' },
  { id: 'linkedin', name: 'LinkedIn', handle: 'AGISTA Media', followers: '119K', url: 'https://linkedin.com' },
];

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    slug: 'rethinking-boardroom-strategy-for-durable-growth',
    title: 'Rethinking Boardroom Strategy for Durable Growth in 2027',
    subtitle: 'How high-performing executive teams are replacing annual static plans with disciplined quarterly capital reviews.',
    excerpt:
      'Across Europe and North America, leadership teams are trading rigid five-year projections for nimble operating cadences rooted in unit economics, talent density, and direct customer feedback.',
    category: 'Business',
    subCategory: 'Strategy',
    author: {
      name: 'Margaret Halstead',
      role: 'Editor-in-Chief, Strategy',
      bio: 'Margaret covers corporate governance, European industrial policy, and board-level capital allocation across mid-market and FTSE 250 firms.',
      initials: 'MH',
      location: 'London',
    },
    publishedAt: 'December 22, 2026',
    archiveMonth: 'December 2026',
    readingTime: 7,
    views: 18420,
    image: IMAGES.boardroom,
    imageCaption: 'Fig. 1 — Executive leadership team reviewing quarterly allocation priorities at the Canary Wharf strategy forum.',
    featured: true,
    sliderOrder: 1,
    popular: true,
    trending: true,
    tags: ['Corporate Strategy', 'Leadership', 'Capital Allocation', 'Governance'],
    sections: [
      {
        id: 'shifting-cadence',
        heading: 'The Shift From Annual Budgets to Rolling Decisions',
        paragraphs: [
          'For decades, corporate planning followed an autumn ritual: spreadsheets assembled in October, negotiated in November, and locked in December. By March, shifting input costs, regulatory adjustments, or unexpected customer demand had already rendered half those assumptions obsolete.',
          'The most resilient executive teams interviewed by AGISTA this quarter no longer treat annual plans as binding contracts. Instead, they define a narrow set of strategic guardrails—gross margin floors, balance-sheet liquidity ratios, and core hiring standards—while reviewing major investments every ninety days.',
        ],
        bullets: [
          'Separate recurring operational maintenance from discretionary growth bets.',
          'Require explicit kill-criteria before approving any multi-quarter product initiative.',
          'Tie executive review memos to primary customer retention data rather than top-line bookings alone.',
        ],
      },
      {
        id: 'clarity-over-consensus',
        heading: 'Why Written Memos Outperform Slide Decks',
        paragraphs: [
          'Organizations moving quickly often confuse meeting volume with decision velocity. When leadership teams switch from bullet-heavy presentations to six-page narrative memos, hidden assumptions surface immediately and debate focuses on trade-offs rather than formatting polish.',
          'During our research across forty-two mid-market companies, firms that instituted pre-read silent review periods reduced decision reversal rates by nearly a third over twelve months.',
        ],
        pullQuote: {
          text: 'Durable growth rarely comes from discovering a dramatic shortcut. It comes from compounding disciplined decisions across every consecutive quarter.',
          attribution: 'Henrik Lindholm, Managing Partner at Northgate Advisory',
        },
      },
      {
        id: 'measuring-execution',
        heading: 'Building Accountability Without Bureaucracy',
        paragraphs: [
          'Quarterly agility works only when ownership stays unmistakable. High-performing boards assign a single named sponsor to each strategic wager and track three leading operational metrics rather than sprawling dashboards of vanity indicators.',
          'Heading into 2027, the organizations pulling ahead share a calm, unhurried discipline: fewer simultaneous initiatives, sharper capital scrutiny, and deeper respect for operational execution.',
        ],
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'capital-discipline-in-higher-rate-environments',
    title: 'Capital Discipline and Cash Flow Visibility in Mature Markets',
    subtitle: 'CFOs share practical frameworks for balancing shareholder returns with long-term research investment.',
    excerpt:
      'With financing costs stabilizing above the ultra-low benchmarks of the previous decade, financial leaders are putting renewed weight on free cash flow conversion and working-capital turnover.',
    category: 'Finance',
    subCategory: 'Capital Allocation',
    author: {
      name: 'David Okafor',
      role: 'Senior Markets Correspondent',
      bio: 'David writes on treasury management, institutional capital markets, and quarterly earnings analysis for AGISTA Finance.',
      initials: 'DO',
      location: 'Frankfurt',
    },
    publishedAt: 'December 19, 2026',
    archiveMonth: 'December 2026',
    readingTime: 6,
    views: 15290,
    image: IMAGES.fintech,
    imageCaption: 'Fig. 2 — Portfolio modeling and sensitivity reviews now run weekly across disciplined mid-market finance desks.',
    featured: true,
    sliderOrder: 2,
    popular: true,
    recommended: true,
    tags: ['Corporate Finance', 'Cash Flow', 'Treasury', 'CFO Insights'],
    sections: [
      {
        id: 'cost-of-capital',
        heading: 'Recalibrating Hurdle Rates Across Business Units',
        paragraphs: [
          'A quiet recalibration has taken place inside corporate treasury departments over the past eighteen months. Projects that easily cleared internal hurdle rates when borrowing stood near two percent now face rigorous payback comparisons against debt retirement and organic margin expansion.',
          'Rather than freezing capital expenditure across the board, disciplined finance leaders are stratifying investments by duration and certainty of payback—protecting mission-critical modernization while delaying speculative expansions.',
        ],
      },
      {
        id: 'working-capital',
        heading: 'Unlocking Liquidity Inside Existing Operations',
        paragraphs: [
          'Before turning to external credit facilities, finance teams are finding substantial liquidity trapped on their own balance sheets. Tightening accounts-receivable cycles, renegotiating staggered supplier terms, and trimming slow-moving inventory can fund an entire year of R&D without dilution.',
        ],
        bullets: [
          'Audit invoice-to-cash bottlenecks across top twenty enterprise accounts.',
          'Automate aging escalations at 15, 30, and 45 days rather than quarter-end.',
          'Benchmark gross margin contribution after full customer-support and logistics overhead.',
        ],
        pullQuote: {
          text: 'Every extra week trimmed from your cash conversion cycle buys strategic patience when market sentiment turns volatile.',
          attribution: 'Claire Beaumont, Chief Financial Officer at Veridian Logistics',
        },
      },
      {
        id: 'communicating-investors',
        heading: 'Clear Guidance Builds Institutional Trust',
        paragraphs: [
          'Institutional shareholders consistently reward management teams that publish honest capital-allocation scorecards. Explaining exactly why a dollar was retained, reinvested, or returned fosters stability across credit and equity markets alike.',
        ],
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'designing-resilient-corporate-technology-architecture',
    title: 'Designing Resilient Enterprise Technology Architecture at Scale',
    subtitle: 'Architectural principles helping CIOs cut cloud overhead while strengthening reliability and audit readiness.',
    excerpt:
      'As enterprise infrastructure grows more interconnected, engineering leaders are simplifying sprawling microservice estates back into cohesive, observable platforms with clear ownership.',
    category: 'Technology',
    subCategory: 'Cloud & Architecture',
    author: {
      name: 'Rajesh Kulkarni',
      role: 'Technology & Systems Editor',
      bio: 'Rajesh advises and reports on enterprise cloud architecture, security compliance, and large-scale engineering leadership.',
      initials: 'RK',
      location: 'Singapore',
    },
    publishedAt: 'December 17, 2026',
    archiveMonth: 'December 2026',
    readingTime: 8,
    views: 14110,
    image: IMAGES.architecture,
    imageCaption: 'Fig. 3 — Modern glass engineering campuses emphasize transparent collaboration across infrastructure and security teams.',
    featured: true,
    sliderOrder: 3,
    trending: true,
    popular: true,
    tags: ['Architecture', 'Cloud', 'Enterprise IT', 'Reliability'],
    sections: [
      {
        id: 'modular-simplicity',
        heading: 'The Return to Modular Simplicity',
        paragraphs: [
          'Five years of rapid cloud expansion left many enterprises maintaining hundreds of loosely coupled services, each with its own deployment pipeline, security footprint, and monthly billing surprise. In 2026, the strongest engineering organizations are actively pruning unnecessary complexity.',
          'Consolidating redundant data stores and returning tightly coupled domains to well-structured modular services often cuts latency in half while reducing on-call fatigue for senior engineers.',
        ],
      },
      {
        id: 'finops-discipline',
        heading: 'Treating Infrastructure Spend as a Product Metric',
        paragraphs: [
          'Modern FinOps teams embed cost transparency directly into pull requests and architectural reviews. When engineering squads see the cost per thousand customer transactions beside uptime metrics, optimization happens naturally rather than during emergency end-of-year audits.',
        ],
        bullets: [
          'Establish automated tagging for every compute cluster, queue, and storage bucket.',
          'Right-size staging and test environments outside core regional business hours.',
          'Review egress charges quarterly alongside multi-region failover requirements.',
        ],
      },
      {
        id: 'security-by-design',
        heading: 'Embedding Security Reviews Earlier in Delivery',
        paragraphs: [
          'With global regulatory expectations tightening around customer data residency and incident reporting, security cannot remain a late-stage checklist. Leading enterprises standardize hardened templates so every new product launches compliant by default.',
        ],
      },
    ],
  },
  {
    id: 'art-4',
    slug: 'building-trust-first-content-and-seo-strategies',
    title: 'Trust-First Content Strategy: Winning Search Without Clickbait',
    subtitle: 'Why authoritative original reporting and clean technical SEO consistently outperform high-volume filler.',
    excerpt:
      'Editorial brands and B2B publishers are discovering that readers—and modern search engines—reward deep subject-matter expertise, fast page speed, and uncluttered reading layouts.',
    category: 'Digital Marketing',
    subCategory: 'Search & Editorial SEO',
    author: {
      name: 'Hannah Alvarez',
      role: 'Director of Digital Strategy',
      bio: 'Hannah leads audience growth research and editorial SEO initiatives for business publications and B2B media brands.',
      initials: 'HA',
      location: 'Chicago',
    },
    publishedAt: 'December 14, 2026',
    archiveMonth: 'December 2026',
    readingTime: 5,
    views: 12960,
    image: IMAGES.marketing,
    imageCaption: 'Fig. 4 — Content strategists mapping quarterly editorial clusters against verified reader search intent.',
    featured: false,
    popular: true,
    trending: true,
    recommended: true,
    tags: ['SEO', 'Content Strategy', 'B2B Marketing', 'Editorial'],
    sections: [
      {
        id: 'authority-over-volume',
        heading: 'Original Perspective Beats Generic Summaries',
        paragraphs: [
          'Publishing three shallow posts a week no longer compounds organic visibility. Readers quickly abandon articles that restate obvious definitions without offering benchmarks, first-hand observations, or actionable structure.',
          'Instead, top-performing marketing teams consolidate efforts into definitive pillar guides supported by concise case analyses, crisp typography, and properly structured headings.',
        ],
      },
      {
        id: 'reader-experience',
        heading: 'Page Experience as a Direct Ranking Advantage',
        paragraphs: [
          'Cluttered pop-ups, shifting ad slots, and sluggish third-party scripts quietly destroy reader retention. A magazine site that loads rapidly, preserves comfortable line lengths, and renders crisp imagery builds habitual return visits that no paid channel can replicate.',
        ],
        bullets: [
          'Keep opening paragraphs concise and answer the core question within the first screen.',
          'Add semantic breadcrumb navigation and scannable table-of-contents anchors.',
          'Refresh high-performing evergreen guides semi-annually with updated figures.',
        ],
      },
    ],
  },
  {
    id: 'art-5',
    slug: 'designing-calm-workspaces-for-deep-executive-focus',
    title: 'Designing Calm Workspaces for Deep Executive Focus',
    subtitle: 'How lighting, tactile tools, and intentional morning boundaries elevate creative and strategic judgment.',
    excerpt:
      'High-stakes decision making rarely flourishes inside endless notification loops. Executives are reimagining their desks and daily schedules around quiet, uninterrupted blocks of thinking time.',
    category: 'Lifestyle',
    subCategory: 'Executive Habits',
    author: {
      name: 'Sophia Lindstrom',
      role: 'Culture & Design Contributor',
      bio: 'Sophia explores architectural workspaces, productivity rituals, and sustainable executive leadership.',
      initials: 'SL',
      location: 'Copenhagen',
    },
    publishedAt: 'December 11, 2026',
    archiveMonth: 'December 2026',
    readingTime: 4,
    views: 9840,
    image: IMAGES.lifestyle,
    imageCaption: 'Fig. 5 — Natural afternoon lighting, analog notebooks, and reduced screen clutter encourage sustained concentration.',
    featured: false,
    recommended: true,
    tags: ['Workspace Design', 'Productivity', 'Executive Life', 'Focus'],
    sections: [
      {
        id: 'analog-morning',
        heading: 'Beginning the Day on Paper Before Opening Email',
        paragraphs: [
          'The first thirty minutes after arriving at a desk often dictate whether a leader spends the day reacting to external urgency or advancing their own highest-priority judgment call. Keeping a linen notebook open for morning synthesis creates calm before the inbox intervenes.',
        ],
      },
      {
        id: 'environment-matters',
        heading: 'Environmental Cues Shape Mental Clarity',
        paragraphs: [
          'Warm task lighting, acoustic calm, and clean visual horizons measurably lower cognitive friction during long analytical sessions. A workspace designed with restraint signals that thoughtful work takes precedence over constant busyness.',
        ],
      },
    ],
  },
  {
    id: 'art-6',
    slug: 'complete-guide-installing-agista-blogger-xml-theme',
    title: 'Step-by-Step Guide: Installing and Customizing the AGISTA Blogger XML Theme',
    subtitle: 'A practical walkthrough covering XML backup, widget layout setup, custom labels, and SEO meta verification.',
    excerpt:
      'Learn how to safely upload the AGISTA XML template to Google Blogger, configure navigation dropdowns, arrange sidebar gadgets, and activate fast responsive typography in under fifteen minutes.',
    category: 'Tutorials',
    subCategory: 'Blogger Guides',
    author: {
      name: 'Tomasz Nowak',
      role: 'Lead Theme Architect',
      bio: 'Tomasz designs fast, accessible XML templates and publishing systems for corporate Blogger and static web platforms.',
      initials: 'TN',
      location: 'Warsaw',
    },
    publishedAt: 'December 09, 2026',
    archiveMonth: 'December 2026',
    readingTime: 6,
    views: 16450,
    image: IMAGES.tutorials,
    imageCaption: 'Fig. 6 — Planning responsive column ratios and widget zones prior to uploading your XML template.',
    featured: false,
    popular: true,
    trending: true,
    tags: ['Blogger XML', 'Theme Setup', 'Layout Editor', 'SEO Tutorial'],
    sections: [
      {
        id: 'backup-upload',
        heading: '1. Back Up Your Existing Template & Upload AGISTA',
        paragraphs: [
          'Before installing any new Blogger template, open your Blogger Dashboard, select Theme, click the dropdown arrow beside Customize, and choose Back up to store a safe copy of your previous XML file locally.',
          'Next, download the AGISTA XML file using the button in the header or footer of this site. Select Restore in the Blogger Theme menu and upload agista-blogger-theme.xml.',
        ],
        bullets: [
          'Verify all existing blog posts, comments, and pages remain safely intact.',
          'Switch Mobile Settings to Desktop view so the responsive CSS media queries control small screens directly.',
          'Customize Primary Blue, Navy, and Golden Yellow variables right inside Theme Designer.',
        ],
      },
      {
        id: 'configure-widgets',
        heading: '2. Arrange Layout Editor Widgets and Labels',
        paragraphs: [
          'Open the Layout tab to review cleanly organized sections: Top Ticker, Main Navigation, Featured Slider, Blog Posts, Right Sidebar (Social Links, Popular Posts, Archive, Labels, Newsletter, Ad Space), and the Multi-Column Footer.',
        ],
      },
      {
        id: 'verify-seo',
        heading: '3. Verify Search Description, Robots, and Speed',
        paragraphs: [
          'Under Settings, enable Meta Tags Search Description and supply a concise summary of your publication. Keep featured hero images under 250 KB in WebP or compressed JPEG format for crisp Core Web Vitals scores.',
        ],
      },
    ],
  },
  {
    id: 'art-7',
    slug: 'operational-excellence-in-distributed-teams',
    title: 'Operational Excellence Across Distributed Global Teams',
    subtitle: 'Practical playbooks for synchronizing engineering, editorial, and sales rhythms across four time zones.',
    excerpt:
      'Clear documentation standards, predictable overlap windows, and crisp handoff rituals turn geographic distribution into a durable operational edge.',
    category: 'Business',
    subCategory: 'Operations',
    author: {
      name: 'Margaret Halstead',
      role: 'Editor-in-Chief, Strategy',
      bio: 'Margaret covers corporate governance, European industrial policy, and board-level capital allocation across mid-market and FTSE 250 firms.',
      initials: 'MH',
      location: 'London',
    },
    publishedAt: 'November 28, 2026',
    archiveMonth: 'November 2026',
    readingTime: 5,
    views: 8730,
    image: IMAGES.boardroom,
    imageCaption: 'Fig. 7 — Regional team leads synchronizing milestone dependencies during a concise biweekly review.',
    featured: false,
    tags: ['Operations', 'Remote Leadership', 'Playbooks'],
    sections: [
      {
        id: 'async-first',
        heading: 'Document Decisions Where Everyone Can Search Them',
        paragraphs: [
          'Distributed teams stall when crucial context disappears inside private chat threads. Maintaining a single indexed decision log keeps new hires and international offices aligned without adding recurring status meetings.',
        ],
      },
    ],
  },
  {
    id: 'art-8',
    slug: 'european-corporate-bond-outlook-q1',
    title: 'Corporate Bond Issuance Trends Heading Into Q1 2027',
    subtitle: 'Refinancing calendars, credit spreads, and what treasury directors are watching this winter.',
    excerpt:
      'Investment-grade issuers have locked in favorable refinancing windows early, signaling steady institutional appetite for disciplined balance sheets.',
    category: 'Finance',
    subCategory: 'Macro Outlook',
    author: {
      name: 'David Okafor',
      role: 'Senior Markets Correspondent',
      bio: 'David writes on treasury management, institutional capital markets, and quarterly earnings analysis for AGISTA Finance.',
      initials: 'DO',
      location: 'Frankfurt',
    },
    publishedAt: 'November 21, 2026',
    archiveMonth: 'November 2026',
    readingTime: 5,
    views: 7420,
    image: IMAGES.fintech,
    imageCaption: 'Fig. 8 — Treasury benchmarking remains tightly anchored to staggered maturity ladders.',
    featured: false,
    tags: ['Bonds', 'Macroeconomics', 'Credit Markets'],
    sections: [
      {
        id: 'maturity-walls',
        heading: 'Staggering Maturity Ladders Ahead of Rate Shifts',
        paragraphs: [
          'Rather than waiting for peak maturity concentrations, finance chiefs across industrials and logistics have steadily extended average debt duration while preserving flexible bank revolvers for opportunistic acquisitions.',
        ],
      },
    ],
  },
  {
    id: 'art-9',
    slug: 'modern-brand-positioning-for-b2b-publications',
    title: 'Modern Brand Positioning for B2B Magazines and Trade Portals',
    subtitle: 'Visual consistency, editorial voice, and why restraint signals institutional credibility.',
    excerpt:
      'When every competitor competes with loud pop-ups and saturated banners, calm typography and authoritative journalism become unmistakable differentiators.',
    category: 'Digital Marketing',
    subCategory: 'Brand Strategy',
    author: {
      name: 'Hannah Alvarez',
      role: 'Director of Digital Strategy',
      bio: 'Hannah leads audience growth research and editorial SEO initiatives for business publications and B2B media brands.',
      initials: 'HA',
      location: 'Chicago',
    },
    publishedAt: 'November 15, 2026',
    archiveMonth: 'November 2026',
    readingTime: 4,
    views: 8190,
    image: IMAGES.marketing,
    imageCaption: 'Fig. 9 — Brand guidelines balancing heritage serif headlines with crisp contemporary UI typography.',
    featured: false,
    tags: ['Branding', 'Publishing', 'Editorial Design'],
    sections: [
      {
        id: 'visual-authority',
        heading: 'Visual Restraint Builds Immediate Reader Confidence',
        paragraphs: [
          'First impressions form in milliseconds. A disciplined color palette anchored by royal blue, deep navy, and restrained golden accents communicates seriousness before a visitor reads a single paragraph.',
        ],
      },
    ],
  },
  {
    id: 'art-10',
    slug: 'zero-trust-governance-for-mid-market-firms',
    title: 'Practical Zero-Trust Governance for Growing Enterprises',
    subtitle: 'Prioritizing identity controls, device posture, and audit trails without slowing everyday work.',
    excerpt:
      'Security modernization succeeds best when rolled out in pragmatic phases tied directly to high-value internal systems and customer records.',
    category: 'Technology',
    subCategory: 'Security & Governance',
    author: {
      name: 'Rajesh Kulkarni',
      role: 'Technology & Systems Editor',
      bio: 'Rajesh advises and reports on enterprise cloud architecture, security compliance, and large-scale engineering leadership.',
      initials: 'RK',
      location: 'Singapore',
    },
    publishedAt: 'October 29, 2026',
    archiveMonth: 'October 2026',
    readingTime: 6,
    views: 6890,
    image: IMAGES.architecture,
    imageCaption: 'Fig. 10 — Phased access governance keeps engineering velocity steady while shrinking risk exposure.',
    featured: false,
    tags: ['Cybersecurity', 'Governance', 'Identity'],
    sections: [
      {
        id: 'identity-first',
        heading: 'Start With Identity and Least-Privilege Access',
        paragraphs: [
          'Replacing broad VPN access with short-lived, role-based identity verification eliminates the most common lateral-movement risk without forcing teams through clunky legacy gateways.',
        ],
      },
    ],
  },
];

export const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 'c-1',
    articleId: 'art-1',
    authorName: 'Daniel Mercer',
    email: 'daniel.mercer@example.com',
    content:
      'The transition to six-page written pre-reads transformed our quarterly business reviews. Decisions that once dragged across three meetings now close in ninety minutes.',
    createdAt: 'December 23, 2026',
    likes: 14,
  },
  {
    id: 'c-2',
    articleId: 'art-1',
    authorName: 'Priya Nair',
    email: 'priya.nair@example.com',
    content:
      'Strong point about explicit kill-criteria. Too many strategic initiatives persist simply because no threshold for pausing was agreed upon at launch.',
    createdAt: 'December 24, 2026',
    likes: 9,
    isReply: true,
    replyTo: 'Daniel Mercer',
  },
  {
    id: 'c-3',
    articleId: 'art-6',
    authorName: 'Kenji Watanabe',
    email: 'kenji.w@example.com',
    content:
      'Uploaded the AGISTA XML template cleanly on a test Blogspot domain. The Layout Editor sections and Popular Posts thumbnails worked right out of the box.',
    createdAt: 'December 12, 2026',
    likes: 11,
  },
];

export const ARCHIVE_MONTHS = Array.from(
  new Set(ARTICLES.map((a) => a.archiveMonth))
).map((month) => ({
  month,
  count: ARTICLES.filter((a) => a.archiveMonth === month).length,
}));
