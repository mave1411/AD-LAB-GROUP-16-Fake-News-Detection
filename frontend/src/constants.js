export const NAV_LINKS = [
  { id: 'home',     label: 'Home'     },
  { id: 'detector', label: 'Detector' },
  { id: 'about',    label: 'About'    },
]

export const STATS = [
  { value: '99.2%', label: 'Accuracy Rate'   },
  { value: '2.1B',  label: 'Articles Scanned' },
  { value: '47ms',  label: 'Avg Response'     },
  { value: '180+',  label: 'Languages'        },
]

export const FLOATING_BADGES = [
  { text: '99.2% ACC', style: 'top-[15%] left-[4%]',  anim: 'animate-float-a' },
  { text: 'NLP v4.1',  style: 'top-[70%] left-[3%]',  anim: 'animate-float-b' },
  { text: 'RoBERTa',   style: 'top-[18%] right-[4%]', anim: 'animate-float-c' },
  { text: 'GPT-4',     style: 'top-[68%] right-[3%]', anim: 'animate-float-a animation-delay-2000' },
]

export const TYPEWRITER_PHRASES = [
  'MISINFORMATION',
  'FAKE NEWS',
  'PROPAGANDA',
  'DISINFORMATION',
]

export const ANALYSIS_STEPS = [
  'Initializing NLP engine...',
  'Cross-referencing sources...',
  'Running bias detection...',
  'Generating report...',
]

export const FAKE_EXPLANATIONS = [
  'Multiple linguistic markers of fabricated content detected — including emotionally manipulative phrasing, unverifiable claims, and absence of credible source citations. Cross-referencing with 847 known fact-checking databases returned 0 corroborating sources.',
  'The neural pattern-matching model detected high entropy in factual consistency, combined with hallmarks of AI-generated disinformation: circular reasoning, false equivalence, and statistical misrepresentation.',
  'Source triangulation failed across 12 independent news databases. The content exhibits coordinated inauthentic behavior patterns consistent with propaganda networks identified in 2023–2024.',
]

export const REAL_EXPLANATIONS = [
  'Content verified against 1,200+ credible sources with 94% agreement. Linguistic structure aligns with established journalistic standards. No detected manipulation markers, bot-amplification signals, or coordinated inauthentic behavior.',
  'Cross-reference analysis confirms factual alignment with Reuters, AP, and BBC primary sources. Sentiment is balanced and the claims are independently verifiable through official records.',
  "The article's claims are substantiated by peer-reviewed research and government data. No statistical anomalies, attribution errors, or information laundering patterns detected.",
]

export const ABOUT_CARDS = [
  {
    icon: '🧠',
    title: 'Neural NLP Engine',
    desc: 'RoBERTa transformer model trained on 2.1B articles across 180+ languages for deep semantic understanding.',
  },
  {
    icon: '🔗',
    title: 'Source Triangulation',
    desc: 'Cross-references 1,200+ authoritative databases, fact-checkers, and wire services in real time.',
  },
  {
    icon: '📊',
    title: 'Bias Detection',
    desc: 'Multi-axis sentiment and framing analysis identifies partisan slant, emotional manipulation, and statistical distortion.',
  },
  {
    icon: '🛡️',
    title: 'Zero Data Retention',
    desc: 'Your content is never stored. All analysis happens in ephemeral secure enclaves and is deleted on completion.',
  },
  {
    icon: '⚡',
    title: '47ms Average',
    desc: 'Edge-deployed inference clusters across 24 global nodes deliver near-instant verdicts regardless of location.',
  },
  {
    icon: '🔄',
    title: 'Continuous Learning',
    desc: 'Model is retrained weekly on emerging disinformation patterns flagged by our global analyst network.',
  },
]

export const FOOTER_LINKS = [
  {
    title: 'PRODUCT',
    links: ['Detector', 'API Access', 'Enterprise', 'Pricing'],
  },
  {
    title: 'COMPANY',
    links: ['About', 'Research', 'Blog', 'Careers'],
  },
  {
    title: 'LEGAL',
    links: ['Privacy', 'Terms', 'Security', 'Cookies'],
  },
]

export const QUICK_TAGS = ['Breaking news', 'Political', 'Health', 'Science', 'Economy']

export const FEATURE_PILLS = [
  '🔒 Private & Secure',
  '⚡ 47ms Response',
  '🌍 180+ Languages',
  '🤖 GPT-4 Powered',
]

export const RESULT_METRICS = [
  'Source Cross-Ref',
  'Linguistic Pattern',
  'Factual Accuracy',
  'Sentiment Bias',
]
