/* Single source of truth for every piece of personal content on the site.
   Edit here, components only handle presentation.

   Long-form case studies live in src/data/caseStudies.js, keyed by the `slug`
   on each project below. */

export const profile = {
  name: 'Muhamad Yoga Ibrahim',
  shortName: 'Yoga Ibrahim',
  initials: 'YI',
  roles: ['AI Engineer', 'Data Scientist', 'Data Analyst', 'ML Practitioner'],
  tagline: 'AI Engineer · Data Scientist · Data Analyst',
  /* Kept word for word in step with the LinkedIn headline. The hero renders
     it as `headlinePillars` below, each pillar linked to its proof. */
  headline: 'AI Engineer | LLM Apps, RAG & AI Agents (MCP) | Building AI for Public-Sector Systems | Python · FastAPI',
  location: 'Bogor, Indonesia',
  timezone: 'Asia/Jakarta',
  email: 'yoga.ibh205@gmail.com',
  phone: '+62 812-9235-8420',
  /* Digits only, country code first, as wa.me expects. Remove it and every
     WhatsApp button on the site disappears with it. */
  whatsapp: '6281292358420',
  availability: 'Open to AI/ML, Data Science & Data Analyst roles',
  /* The hero's badge: the hero speaks to AI Engineer hiring first. */
  heroAvailability: 'Open to AI Engineer roles · Bogor, Indonesia · Remote or hybrid',
  workMode: 'Remote or hybrid',
  /* Optional. Set it (e.g. 'One month') and the recruiter briefs show it
     under "At a glance"; left out, the row is simply not rendered. */
  // noticePeriod: '',
  cvFile: 'Muhamad_Yoga_Ibrahim_CV_AI_Engineer.pdf',
  githubUser: 'yogaibhh',
  /* Hero copy. Client work stays anonymous and figure-free here too. */
  heroSummary:
    'I build LLM applications, RAG pipelines and AI agents on the Model Context Protocol, and I put them to work inside public-sector systems: a legal-drafting assistant with versioned AI review, an MCP server that turns complaint data into finished infographics, and a self-hosted agent that routes incoming citizen complaints. Python and FastAPI on the backend, a data-engineering foundation underneath.',
  summary:
    'AI/ML engineer building edge-inference models, integrating LLM providers (OpenAI, Groq, OpenRouter, Deepgram) into production tooling, and shipping agentic workflows with the Model Context Protocol, backed by a data engineering foundation in Python, Elasticsearch and PostgreSQL.',
  bio: [
    "I'm an AI/ML-focused engineer based in Bogor, Indonesia. I train and deploy edge-inference models (PyTorch, TensorFlow Lite), integrate multiple LLM providers into production tooling, and build agentic data workflows with the Model Context Protocol.",
    'Right now I own full-stack scope, frontend through database, in an AI Native engineering track. I shipped a standardised full-stack boilerplate that replaced a fragmented internal dashboard system, and my background in data engineering (Python ETL pipelines, Elasticsearch, PostgreSQL) gives me a practical foundation for building the data layer that AI systems depend on.',
  ],
  now: [
    'Migrating a fragmented internal BI system onto one AI-generated full-stack boilerplate',
    'Running a self-hosted Hermes Agent deployment that turns recurring engineering work into reusable skills',
    'Researching multi-format data cleaning across documents, spreadsheets, audio and satellite imagery',
    'Building MCP servers that let agents query production data under strict read-only scope',
  ],
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/yogaibhh', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhamadyogaibra', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:yoga.ibh205@gmail.com', icon: 'mail' },
  ...(profile.whatsapp
    ? [{ label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp}`, icon: 'whatsapp' }]
    : []),
]

/* `id` lets the recruiter briefs pick a stat without depending on order. */
export const stats = [
  { id: 'years', value: 2, suffix: '', label: 'Years of experience', hint: 'Five roles since 2023, from data analyst to AI native engineer' },
  { id: 'reporting', value: 40, suffix: '%', label: 'Faster reporting', hint: 'Automated meteorological data workflows' },
  { id: 'llm-providers', value: 4, suffix: '', label: 'LLM providers integrated', hint: 'OpenAI · Groq · OpenRouter · Deepgram' },
  { id: 'dashboards', value: 9, suffix: '', label: 'Live dashboards shipped', hint: 'Interactive demos you can open on this site' },
]

/* The hero's three numbers, chosen for AI Engineer screening. None of them
   is a production figure from client work: they count what I have built. */
export const heroStats = [
  stats.find((s) => s.id === 'years'),
  stats.find((s) => s.id === 'llm-providers'),
  {
    id: 'mcp-servers',
    value: 3,
    suffix: '',
    label: 'MCP servers built',
    hint: 'Read-only SQL analyst · Power BI report builder · complaint-data infographics',
  },
]

/* The LinkedIn headline, split into the pillars the hero shows. Each one
   links to the work that proves it, so a recruiter can check the claim in
   one click. `to` is a route; `scrollTo` is a section id on the home page. */
export const headlinePillars = [
  { label: 'LLM Apps', icon: 'spark', to: '/project/sahara' },
  { label: 'RAG', icon: 'book', to: '/project/rag-indonesian-wikipedia' },
  { label: 'AI Agents (MCP)', icon: 'terminal', to: '/project/adumas-mcp' },
  { label: 'Public-Sector Systems', icon: 'shield', scrollTo: 'work' },
  { label: 'Python · FastAPI', icon: 'code', to: '/project/adumas' },
]

/* The hero's right-hand panel: one row per pillar, each a real project.
   Client rows stay anonymous and figure-free, like the cards they open. */
export const heroProof = [
  {
    pillar: 'LLM app',
    title: 'SAHARA',
    body: 'Legal-drafting assistant for a government legal bureau, with AI review on versioned master prompts.',
    to: '/project/sahara',
    icon: 'spark',
  },
  {
    pillar: 'RAG',
    title: 'RAG over Indonesian Wikipedia',
    body: 'Hybrid dense + BM25 retrieval, and every citation in an answer checked in code rather than trusted.',
    to: '/project/rag-indonesian-wikipedia',
    icon: 'book',
  },
  {
    pillar: 'MCP server',
    title: 'adumas-mcp',
    body: 'Lets an internal assistant query complaint data and hand back a finished infographic.',
    to: '/project/adumas-mcp',
    icon: 'terminal',
  },
  {
    pillar: 'AI agent',
    title: 'Hermes',
    body: 'Self-hosted agent with read-only MCP access that routes incoming citizen complaints on a schedule.',
    to: '/project/hermes-agent',
    icon: 'layers',
  },
]

export const experiences = [
  {
    role: 'AI Native Engineer',
    company: 'PT Pixel Digital (PT Ebdesk Teknologi)',
    location: 'Tangerang',
    period: 'Jun 2026 to Present',
    current: true,
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Keycloak', 'LLM APIs'],
    bullets: [
      'Built core modules of ADUMAS, a public-complaint intelligence platform for a provincial government: verification-to-disposition routing, agency performance dashboards, automated reports, RBAC on Keycloak SSO and Telegram production alerting',
      'Built SAHARA, a legal-drafting assistant for a government legal bureau, with AI review on versioned master prompts and 16- and 18-step drafting workflows for decrees and governor regulations',
      'Wrote adumas-mcp, a 14-tool MCP server that gives an internal AI assistant the complaint data and generates choropleth, donut and trend infographics from it',
      'Migrated a legacy ERP dashboard system into GCO Template, a multi-tenant government dashboard with Mapbox maps and an embedded AI assistant, used by several regency governments',
      'Onboarded government applications onto a shared Keycloak / OIDC SSO, standardising login pages, roles and entitlements',
      'Deployed a self-hosted Hermes Agent with read-only MCP access to internal data; a scheduled job on it auto-dispositions incoming complaints',
      'Researching additional applied-AI capabilities: multi-format data cleaning (documents, spreadsheets, video, audio, satellite imagery), handwritten-document extraction from scanned PDFs, and Google Earth Engine code generation',
    ],
  },
  {
    role: 'Data Scientist',
    company: 'PT Pixel Digital (PT Ebdesk Teknologi)',
    location: 'Tangerang',
    period: 'Oct 2025 to Jun 2026',
    stack: ['Python', 'Elasticsearch', 'Mapbox GL', 'Google Earth Engine'],
    bullets: [
      'Engineered Python-based ETL pipelines to parse and normalise high-volume unstructured data feeding the National Stability Index and NPI predictive models',
      'Built React-based geospatial monitoring dashboards backed by Elasticsearch/Lucene queries and Mapbox GL, rendering real-time spatial and network-flow (Sankey) data for security operations',
      'Developed a fire-risk prediction model (Karhutla) using Google Earth Engine and NASA POWER meteorological data',
      'Prototyped AI-agent-assisted dashboard and template generation for internal ERP tooling, an early version of the full-stack standardisation work later formalised in the AI Native role',
    ],
  },
  {
    role: 'Data Analyst',
    company: 'PT Pixel Digital (PT Ebdesk Teknologi)',
    location: 'Tangerang',
    period: 'May to Oct 2025',
    stack: ['PostgreSQL', 'Python', 'BI'],
    bullets: [
      'Integrated multi-agent simulation outputs into PostgreSQL, connecting raw simulation logs to downstream visualisation layers',
      'Built dashboards tracking trade patterns and geopolitical trends for stakeholder use',
    ],
  },
  {
    role: 'Data Analyst',
    company: 'Anugerah Wisesa Selaras (weathermod.id)',
    location: 'Bandung',
    period: 'Oct to Dec 2024',
    stack: ['Python', 'Google Colab', 'Excel'],
    bullets: [
      'Processed and analysed 480+ hours of weather data in Python (Google Colab) and Excel, automating cleaning and visualisation workflows',
      'Cut reporting time by 40% through automated data processing workflows for large meteorological datasets',
    ],
  },
  {
    role: 'Research Assistant',
    company: 'PIAREA Environment & Technology',
    location: 'Bogor',
    period: 'Sep to Oct 2023',
    stack: ['Excel', 'ArcGIS'],
    bullets: [
      'Processed 175,000+ hourly weather data points (10 years of rainfall and temperature) in Excel',
      'Compiled the 2023 DKI Jakarta Air Quality Monitoring Map Album across 20+ monitoring locations',
    ],
  },
]

export const projectCategories = ['All', 'AI & LLM', 'Machine Learning', 'Data Analysis', 'Data Engineering']

export const projects = [
  {
    slug: 'hermes-agent',
    title: 'Hermes Agent Deployment',
    blurb: 'Self-hosted autonomous agent, wired into a real engineering team’s week.',
    description:
      'Deployed Nous Research’s open-source Hermes Agent on internal infrastructure and integrated it into day-to-day engineering work. Self-hosted so internal data never leaves, extended with read-only MCP servers, and set up so recurring workflows get captured as reusable agent skills instead of re-prompted every week.',
    tags: ['Hermes Agent', 'MCP', 'Self-hosted', 'Agent Skills', 'LLM Ops'],
    category: 'AI & LLM',
    metric: { value: 'Self-hosted', label: 'agent runtime' },
    featured: true,
    icon: 'spark',
    link: '',
  },
  {
    slug: 'cloud-seeding-hunter',
    title: 'Cloud Seeding Hunter',
    blurb: 'Offline edge-ML classifier and Flutter field app for cloud-seeding crews.',
    description:
      'Trained and deployed a lightweight edge-inference classification model (PyTorch, TensorFlow Lite) for offline, on-device predictions in remote areas. Built the Flutter mobile app end to end, including an interactive geospatial tracking dashboard for the field engineering team.',
    tags: ['Flutter', 'PyTorch', 'TensorFlow Lite', 'Edge AI', 'Geospatial'],
    category: 'Machine Learning',
    metric: { value: '100%', label: 'offline inference' },
    featured: true,
    icon: 'cloud',
    link: '',
  },
  {
    slug: 'mcp-ai-data-analyst',
    title: 'MCP AI Data Analyst',
    blurb: 'Natural-language SQL over a live database, sandboxed to read-only.',
    description:
      'Configured the Model Context Protocol to connect a local PostgreSQL instance for real-time, natural-language querying of production tables, scoped to a strict read-only role so every AI operation is sandboxed. The public SQLite demo proves the sandbox by attacking it.',
    tags: ['MCP', 'PostgreSQL', 'AI Agent', 'Python'],
    category: 'AI & LLM',
    metric: { value: '13/13', label: 'sandbox checks' },
    featured: true,
    icon: 'terminal',
    link: 'https://github.com/yogaibhh/mcp-sqlite-analyst',
  },
  {
    slug: 'powerbi-dashboard-skill',
    title: 'Power BI Dashboard Skill',
    blurb: 'An MCP server and agent skill that build a whole bound Power BI report from a semantic model.',
    description:
      'Generates complete, field-bound Power BI dashboards in the open PBIR format from a semantic model: 16 MCP tools plus an agent skill with PowerShell helpers, 14 grid layouts, 7 themes, an HTML wireframe renderer, and validators that check every binding and field reference before the report is opened.',
    tags: ['MCP', 'TypeScript', 'Power BI', 'Agent Skills', 'PowerShell'],
    category: 'AI & LLM',
    metric: { value: '16', label: 'MCP tools' },
    icon: 'grid',
    link: 'https://github.com/yogaibhh/skills-agent-dashboard-powerbi',
  },
  {
    slug: 'ai-screen-reader',
    title: 'AI Screen Reader',
    blurb: 'Cross-platform desktop agent that reads and explains on-screen context.',
    description:
      'Electron/React desktop app integrating multiple LLM providers (Deepgram, Groq, OpenRouter) to read and interpret on-screen visual context automatically, with API credential handling across a compiled cross-platform executable.',
    tags: ['Electron', 'React', 'Deepgram', 'Groq', 'OpenRouter'],
    category: 'AI & LLM',
    metric: { value: '3', label: 'LLM providers' },
    icon: 'eye',
    link: '',
  },
  {
    slug: 'clean-data-skill',
    title: 'Clean Data Skill',
    blurb: 'An agent skill that turns "clean this dataset" into a reproducible pipeline, for almost any format.',
    description:
      'A Claude Code agent skill that profiles an input, picks cleaning rules from documented catalogs, researches the format on the web when no catalog covers it, then generates and runs a reproducible Python script and writes a report explaining every decision. Handles tabular, image, geospatial, video and audio data, and never touches the raw files.',
    tags: ['Agent Skills', 'Python', 'Data Cleaning', 'Geospatial', 'Reproducibility'],
    category: 'Data Engineering',
    metric: { value: '20+', label: 'formats handled' },
    icon: 'pipeline',
    link: 'https://github.com/yogaibhh/claude-clean-data-skill',
  },
  {
    slug: 'build-dashboard-skill',
    title: 'Build Dashboard Skill',
    blurb: 'An agent skill that builds genuinely interactive Excel dashboards, verified against pandas.',
    description:
      'A Claude Code agent skill that profiles a dataset, proposes a dashboard plan and waits for confirmation, then generates a reproducible script producing an Excel workbook with KPI cards, native charts and a real dropdown filter driving SUMIFS formulas. Optionally publishes to Google Sheets, and the filter engine was verified by driving Excel through COM automation.',
    tags: ['Agent Skills', 'Python', 'Excel', 'Google Sheets', 'Data Visualization'],
    category: 'Data Analysis',
    metric: { value: '2', label: 'output targets' },
    icon: 'chart',
    link: 'https://github.com/yogaibhh/claude-build-dashboard-skill',
  },
  {
    slug: 'rag-indonesian-wikipedia',
    title: 'RAG over Indonesian Wikipedia',
    blurb: 'Hybrid dense + BM25 question answering, with every citation checked rather than trusted.',
    description:
      'Retrieval-augmented generation over 50 Indonesian Wikipedia articles on AI. Jina v5 embeddings and BM25 are fused with Reciprocal Rank Fusion, answers come from Claude with native citations or from Groq with citation markers verified in code, and a labeled eval with a random baseline shows hybrid beating either retriever alone. 67 tests, none of which call an API.',
    tags: ['RAG', 'Python', 'NumPy', 'BM25', 'Embeddings'],
    category: 'AI & LLM',
    metric: { value: '50', label: 'articles indexed' },
    icon: 'book',
    link: 'https://github.com/yogaibhh/Learn-RAG',
  },
  {
    slug: 'cloudflare-image-gen-mcp',
    title: 'Free Image Generation for Claude Code',
    blurb: 'A free Cloudflare Workers AI provider added to an open-source image-generation MCP server.',
    description:
      'Fork of the MIT-licensed claude-image-gen plugin that adds Cloudflare Workers AI (FLUX.2 klein and four other models) as the default provider, so Claude Code can generate UI assets without paying per image. Adds reference images on the klein models, rewrites the image skill around art direction, and documents free-tier pricing, model limits and live test results.',
    tags: ['MCP', 'TypeScript', 'Cloudflare Workers AI', 'Agent Skills', 'Image Generation'],
    category: 'AI & LLM',
    metric: { value: '~95', label: 'free images a day' },
    icon: 'layers',
    link: 'https://github.com/yogaibhh/claude-mcp-cloudflare-image-gen-free-model',
  },
  {
    slug: 'telco-churn-prediction',
    title: 'Telco Customer Churn Prediction',
    blurb: 'Three-model churn comparison on 7,043 subscribers, 0.84 ROC-AUC.',
    description:
      'End-to-end churn analysis of 7,043 telecom customers: EDA of churn drivers, leak-free sklearn preprocessing pipelines, and a three-model comparison reaching 0.84 ROC-AUC. Permutation importance points at tenure, fiber-optic service and month-to-month contracts.',
    tags: ['Python', 'scikit-learn', 'Machine Learning', 'EDA'],
    category: 'Machine Learning',
    metric: { value: '0.84', label: 'ROC-AUC' },
    icon: 'chart',
    link: 'https://github.com/yogaibhh/telco-churn-prediction',
  },
  {
    slug: 'chinook-sql-analytics',
    title: 'Music Store SQL Analytics',
    blurb: 'Twelve business questions answered in pure SQL, CTEs and window functions.',
    description:
      'Twelve business questions answered in pure SQL on the Chinook database, using CTEs, window functions (LAG, ROW_NUMBER, running totals) and multi-table joins, surfacing revenue concentration, catalog dead stock and customer lifetime value.',
    tags: ['SQL', 'SQLite', 'Window Functions', 'Data Analysis'],
    category: 'Data Analysis',
    metric: { value: '12', label: 'business questions' },
    icon: 'database',
    link: 'https://github.com/yogaibhh/chinook-sql-analytics',
  },
  {
    slug: 'weather-etl-pipeline',
    title: 'Weather ETL Pipeline',
    blurb: 'Idempotent API-to-warehouse pipeline with data-quality gates and 17 tests.',
    description:
      'Production-style ETL from the Open-Meteo API into a SQLite dim/fact warehouse for five Indonesian cities (4,560 daily rows): retry and backoff on extraction, data-quality gates, idempotent upserts, structured logging and 17 unit tests.',
    tags: ['Python', 'ETL', 'SQLite', 'Data Engineering'],
    category: 'Data Engineering',
    metric: { value: '17', label: 'unit tests' },
    icon: 'pipeline',
    link: 'https://github.com/yogaibhh/weather-etl-pipeline',
  },
  {
    slug: 'indonesia-earthquake-analysis',
    title: 'Indonesia Earthquake Analysis',
    blurb: 'Gutenberg-Richter b-value fitting across 10,294 M4.5+ events.',
    description:
      'Geospatial EDA of 10,294 M4.5+ earthquakes from the USGS catalog (2015 to 2026): Gutenberg-Richter b-value fitting, depth profiling, and a spatial map that traces the Sunda subduction zone from epicentres alone.',
    tags: ['Python', 'Geospatial', 'EDA', 'USGS API'],
    category: 'Data Analysis',
    metric: { value: '10,294', label: 'events analysed' },
    icon: 'globe',
    link: 'https://github.com/yogaibhh/indonesia-earthquake-analysis',
  },
  {
    slug: 'fmcg-excel-dashboard',
    title: 'FMCG Sales Dashboard (Excel)',
    blurb: 'Excel BI dashboard generated end to end by a reproducible Python workflow.',
    description:
      'Interactive Excel dashboard built from cleaned FMCG transaction data: KPI cards, native charts, and a real dropdown-driven filter wired to SUMIFS and AVERAGEIFS formulas, generated end to end by a reproducible Python workflow.',
    tags: ['Excel', 'Python', 'Data Visualization', 'BI'],
    category: 'Data Analysis',
    metric: { value: '1 script', label: 'fully reproducible' },
    icon: 'grid',
    link: 'https://github.com/yogaibhh/fmcg-dashboard-excel-testing',
  },
]

/* Client work from the AI Native role, shown in the "Selected work" section.
   Same shape as `projects` so the case-study page renders either list.
   `category` here is the card's label, not a filter-bar category.

   House rules for this list and its case studies, because the work belongs
   to clients: no production figures of any kind (volumes, users, agency
   counts, timings, run counts), no client or agency names (say "a provincial
   government" / "regency governments"), no screenshots or real data, and no
   links to internal URLs or client domains. Product names are fine.

   An entry whose slug already exists in `projects` (Hermes) is a pointer: its
   card opens the existing case study instead of a new one.

   `ai` is the card's "AI layer" line: where the AI sits in the project, or,
   for platform work, what the AI systems rely on it for. Same rules apply.

   Order is deliberate: the AI-heaviest work first, platform work after. */
export const workContext = {
  company: 'PT Ebdesk Teknologi',
  role: 'AI Native Engineer',
  period: 'Jun 2026 to present',
}

export const workProjects = [
  {
    slug: 'sahara',
    title: 'SAHARA',
    category: 'Legal AI',
    blurb:
      'Helps a government legal bureau draft decrees and regulations through a guided, reviewable process instead of a blank document.',
    description:
      'A legal-drafting assistant for a government legal bureau: AI review driven by versioned master prompts, a 16-step flow for decrees (SK) and an 18-step flow for governor regulations (Pergub), a home screen shaped to each role, and an internal logging app.',
    ai: 'AI review driven by versioned master prompts, at each drafting step',
    tags: ['React/TypeScript', 'FastAPI', 'PostgreSQL', 'Agno', 'Keycloak'],
    icon: 'book',
    link: '',
  },
  {
    slug: 'adumas-mcp',
    title: 'adumas-mcp',
    category: 'MCP',
    blurb:
      'Lets the internal AI assistant answer questions about complaint data and hand back a finished infographic, not a table to chart by hand.',
    description:
      'An MCP server with 14 tools that gives the internal AI assistant access to complaint data and lets it produce infographics: choropleth maps, donut charts and trend lines.',
    ai: 'Purpose-built MCP tools an assistant calls to query data and draw charts',
    tags: ['Python', 'MCP'],
    icon: 'terminal',
    link: '',
  },
  {
    slug: 'hermes-agent',
    title: 'Hermes',
    category: 'Agent Ops',
    blurb:
      'Takes routine triage off people’s desks: a self-hosted agent runs a scheduled job that dispositions incoming complaints to the responsible agency.',
    ai: 'Self-hosted agent with read-only MCP access to internal data',
    tags: ['Hermes Agent', 'MCP', 'Cron', 'Self-hosted'],
    icon: 'spark',
  },
  {
    slug: 'adumas',
    title: 'ADUMAS',
    category: 'Platform',
    blurb:
      'Gets a public complaint from the moment it is filed to the regional agency that has to act on it, and shows who is keeping up.',
    description:
      'A public-complaint intelligence platform for a provincial government. I built the verification-to-disposition flow that routes each complaint to the responsible regional agency (OPD), the agency performance dashboard, automated reports, role-based access on Keycloak SSO, and production alerting through a Telegram bot.',
    ai: 'The platform the Hermes agent routes incoming complaints on',
    tags: ['React/TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase', 'Kafka', 'Keycloak', 'Agno'],
    icon: 'layers',
    link: '',
  },
  {
    slug: 'gco-template',
    title: 'GCO Template',
    category: 'Dashboard',
    blurb:
      'Replaces a one-off legacy ERP dashboard with a single multi-tenant template that each regency government gets its own instance of.',
    description:
      'A multi-tenant government dashboard template migrated from a legacy ERP dashboard, with Mapbox maps and an embedded AI assistant, now used by several regency governments.',
    ai: 'An AI assistant embedded in every tenant’s dashboard',
    tags: ['React/TypeScript', 'FastAPI', 'Mapbox', 'ECharts'],
    icon: 'grid',
    link: '',
  },
  {
    slug: 'sso-onboarding',
    title: 'SSO Onboarding',
    category: 'Platform',
    blurb:
      'Moves many separate government apps onto one shared sign-in, so login pages, roles and entitlements stop being reinvented per app.',
    description:
      'Onboarding many government applications onto a shared Keycloak/OIDC single sign-on, standardising the login page, the role model and entitlements across them.',
    ai: 'The identity layer: one Keycloak sign-in instead of one login per app',
    tags: ['Keycloak', 'OpenID Connect', 'RBAC', 'SSO'],
    icon: 'shield',
    link: '',
  },
]

/* Every project with a page of its own, each once: the open-source and
   personal list first, then client work that is not already in it. */
export const allProjects = [
  ...projects,
  ...workProjects.filter((w) => !projects.some((p) => p.slug === w.slug)),
]

export const skillGroups = [
  {
    title: 'AI / ML',
    icon: 'spark',
    accent: 'primary',
    skills: [
      { name: 'LLM API integration', detail: 'OpenAI · Groq · OpenRouter · Deepgram', level: 90 },
      { name: 'Model Context Protocol', detail: 'Agentic tool servers, read-only scoping', level: 85 },
      { name: 'Agent deployment', detail: 'Self-hosted Hermes Agent, skills, cron', level: 80 },
      { name: 'PyTorch & TensorFlow Lite', detail: 'Training through quantised edge inference', level: 78 },
      { name: 'scikit-learn', detail: 'Pipelines, model comparison, explainability', level: 82 },
    ],
  },
  {
    title: 'Data Engineering',
    icon: 'pipeline',
    accent: 'teal',
    skills: [
      { name: 'Python', detail: 'Pandas · NumPy · requests · pytest', level: 92 },
      { name: 'SQL & PostgreSQL', detail: 'CTEs, window functions, schema design', level: 88 },
      { name: 'Elasticsearch', detail: 'Lucene queries, aggregations', level: 75 },
      { name: 'ETL design', detail: 'Idempotent loads, quality gates, retries', level: 84 },
    ],
  },
  {
    title: 'Frontend & Apps',
    icon: 'code',
    accent: 'violet',
    skills: [
      { name: 'React', detail: 'Hooks, routing, data-viz dashboards', level: 85 },
      { name: 'Recharts & D3-style viz', detail: 'BI charts, Sankey, maps', level: 80 },
      { name: 'Flutter (Dart)', detail: 'Field apps with on-device ML', level: 70 },
      { name: 'Electron', detail: 'Cross-platform desktop packaging', level: 68 },
    ],
  },
  {
    title: 'Geospatial',
    icon: 'globe',
    accent: 'amber',
    skills: [
      { name: 'Google Earth Engine', detail: 'Satellite composites, fire-risk modelling', level: 80 },
      { name: 'Mapbox GL & Leaflet', detail: 'Real-time spatial monitoring layers', level: 82 },
      { name: 'ArcGIS', detail: 'Cartography and map album production', level: 65 },
      { name: 'NASA POWER / USGS APIs', detail: 'Meteorological and seismic feeds', level: 78 },
    ],
  },
]

/* Flat list used by the tech marquee */
export const techMarquee = [
  'Python', 'PyTorch', 'TensorFlow Lite', 'scikit-learn', 'Pandas', 'NumPy',
  'PostgreSQL', 'Elasticsearch', 'SQL', 'MCP', 'Hermes Agent', 'OpenAI', 'Groq',
  'OpenRouter', 'Deepgram', 'React', 'Recharts', 'Flutter', 'Electron',
  'Google Earth Engine', 'Mapbox GL', 'Leaflet', 'Vite', 'Git',
]

export const education = {
  school: 'IPB University',
  location: 'Bogor, Indonesia',
  degree: 'Applied Meteorology',
  period: '2020 to 2024',
  gpa: '3.67 / 4.00',
  activities: [
    'Research assistant and presenter at international conferences',
    'Treasurer and PKM team leader',
    'Presented on the AOD and PM relationship in Jakarta',
  ],
}

export const certifications = [
  { name: 'Associate Data Analyst in Python', issuer: 'DataCamp' },
  { name: 'Associate Data Analyst in PowerBI', issuer: 'DataCamp' },
  { name: 'Working with the OpenAI API', issuer: 'DataCamp', year: '2025' },
  { name: 'Associate Business Analyst in SQL', issuer: 'DataCamp', year: '2025' },
  { name: 'Associate Data Analyst in SQL', issuer: 'DataCamp', year: '2025' },
  { name: 'Data Analyst, Generasi Gigih 3.0', issuer: 'GoTo Impact Foundation', year: '2023' },
]

export const awards = [
  { title: 'Finalist, National Infographic Competition', org: 'Agrocompetition', year: '2022' },
  { title: 'Presenter, Indonesian Aerosol Association Conference', org: 'IAA', year: '2024' },
  { title: 'Best Member, Special Team Division', org: 'PSN', year: '2021' },
]
