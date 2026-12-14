/* Long-form case studies, keyed by the `slug` on each entry in `projects`
   (src/data/profile.js). A project without an entry here still renders its
   card, it just has no "Read the case study" link.

   Every figure below is sourced from the project's own repository README or
   from the CV. A study that is still waiting on a real measurement carries a
   `pendingMetric` line, which renders only while running the dev server, so
   the published page never advertises a gap. */

const caseStudies = {
  /* ------------------------------------------------------------------ */
  /* Office work at PT Ebdesk Teknologi. Clients are described ("a
     provincial government", "regency governments") and never named. No
     screenshots, no real records, and no links to internal URLs or client
     domains. The production figures were cleared for publication. */
  adumas: {
    tagline:
      'A public-complaint intelligence platform for a provincial government, carrying a complaint from the citizen who sent it to the agency that has to act on it.',
    role: 'AI Native Engineer, full-stack',
    context: [
      'Citizens send complaints to a provincial government through several channels at once, WhatsApp and QR codes among them. Each one has to be checked, sorted out from the spam, and handed to the regional agency (OPD) that is actually responsible. When that hand-off is manual, complaints wait in an inbox and nobody can say which agency is slow.',
      'ADUMAS is the platform that does the hand-off. I built the modules that move a complaint from verification to disposition, the dashboards that show how each agency is doing with what it was given, and the operational pieces that keep the thing running in production.',
    ],
    challenge:
      'Route every legitimate complaint to the right agency quickly, give leadership a performance view of 47 agencies they can trust, and keep it observable in production, without one account being able to see more than its role allows.',
    approach: [
      {
        title: 'Verification first, then disposition',
        body: 'A complaint is verified before it is routed, so what is not a real complaint can be set aside instead of landing on an agency’s desk. Once verified, the disposition step assigns it to the responsible agency.',
      },
      {
        title: 'Dashboards per agency, not just totals',
        body: 'The performance dashboards break the numbers down by agency rather than stopping at a provincial total. A total hides the agency that is falling behind; a per-agency view is something a supervisor can act on.',
      },
      {
        title: 'Reports that write themselves',
        body: 'Reports are generated automatically from the platform’s own data, so nobody assembles them by hand and a report does not depend on someone remembering to build it.',
      },
      {
        title: 'Access decided by role, signed in once',
        body: 'Role-based access control sits on a shared Keycloak SSO, so what an account can see follows from its role, and accounts are managed in one identity provider rather than in a user table per application.',
      },
      {
        title: 'Alerting where the team already is',
        body: 'Production alerts go to a Telegram bot, so a failure in the pipeline reaches an engineer’s phone instead of waiting in a log file until somebody happens to look.',
      },
      {
        title: 'The platform underneath',
        body: 'The application runs on FastAPI, PostgreSQL and Supabase behind a React and TypeScript frontend, with Kafka for event streaming, S3 object storage, and LLM agents built on Agno.',
      },
    ],
    results: [
      { value: '13,700+', label: 'complaints handled', note: 'Since July 2026, 5,900+ of them flagged as spam' },
      { value: '46 of 47', label: 'agencies using it', note: 'Regional agencies (OPD) of a provincial government' },
      { value: '96%', label: 'of WhatsApp and QR complaints dispositioned', note: 'At a median of 9 hours' },
      { value: '120+', label: 'monthly active users', note: 'Across the agencies on the platform' },
    ],
    lessons: [
      'More than 40% of what came in was flagged as spam. That is the case for verifying before routing: dispositioning first and cleaning up afterwards would have handed every agency the noise along with the work.',
      'Adoption is a metric worth watching as closely as speed. A median disposition time only means something if nearly every agency is actually on the platform, and 46 of 47 is what makes the 9-hour figure representative.',
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript'] },
      { group: 'Backend', items: ['FastAPI', 'PostgreSQL', 'Supabase', 'Kafka', 'Object storage'] },
      { group: 'AI & identity', items: ['Agno (LLM agents)', 'Keycloak SSO', 'RBAC', 'Telegram bot alerting'] },
    ],
    links: [],
    privateWork: true,
  },

  /* ------------------------------------------------------------------ */
  sahara: {
    tagline:
      'A drafting assistant for a government legal bureau: AI review on versioned prompts, inside the workflow the bureau already follows.',
    role: 'AI Native Engineer, full-stack',
    context: [
      'A government legal bureau drafts decrees (SK) and governor regulations (Pergub), and each kind of document follows a fixed sequence of drafting, review and approval steps. The sequence is the real product: skip a step and the document is not valid, whatever its wording says.',
      'SAHARA puts that sequence into software and adds an AI reviewer to it. The goal was never to let a model write law. It was to give the drafters a careful second reader that works inside the procedure instead of next to it.',
    ],
    challenge:
      'Add AI review to legal drafting without letting it become a black box: every review has to be traceable to the exact instructions it ran on, and every step has to match the procedure the bureau is bound by.',
    approach: [
      {
        title: 'The workflow is the spine',
        body: 'Decrees run through a 16-step workflow and governor regulations through an 18-step one. The application carries a document through those steps in order, instead of relying on people to remember where it is.',
      },
      {
        title: 'Versioned master prompts',
        body: 'The AI review runs on master prompts that are versioned like code, so a change to what the model is told to check is a deliberate, recorded change rather than an edit nobody can trace.',
      },
      {
        title: 'A home screen per role',
        body: 'Each role lands on its own home screen built around the work that role does, rather than one shared screen everybody has to filter.',
      },
      {
        title: 'An internal log application',
        body: 'A separate internal log application gives the team one place to look when something in the system needs explaining, without cluttering the drafting screens.',
      },
      {
        title: 'One sign-on with the rest of the estate',
        body: 'Access goes through Keycloak, the same identity provider the other government applications use, so a bureau account and its role come from one place.',
      },
    ],
    results: [
      { value: '16', label: 'steps in the decree workflow', note: 'Decrees (SK)' },
      { value: '18', label: 'steps in the regulation workflow', note: 'Governor regulations (Pergub)' },
      { value: 'Versioned', label: 'master prompts', note: 'Changes to the AI review are recorded' },
      { value: 'Per role', label: 'home screens', note: 'Built around the work each role does' },
    ],
    lessons: [
      'In a regulated workflow the AI is the smallest part. Most of the work was encoding the procedure correctly, because a good review attached to a step the document should never have reached is still a wrong outcome.',
      'Prompts are configuration that changes behaviour, so they deserve the same versioning as code. Without it, there is no way to explain why a review said what it said once the prompt has moved on.',
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript'] },
      { group: 'Backend', items: ['FastAPI', 'PostgreSQL'] },
      { group: 'AI & identity', items: ['Agno (LLM agents)', 'Versioned prompts', 'Keycloak SSO'] },
    ],
    links: [],
    privateWork: true,
  },

  /* ------------------------------------------------------------------ */
  'adumas-mcp': {
    tagline:
      'An MCP server that lets an internal AI assistant answer questions about public complaints, and draw the chart that goes with the answer.',
    role: 'AI engineer',
    context: [
      'ADUMAS holds the complaint data, but the people asking questions about it are not going to write SQL. They want to ask an assistant which regions complained most this month, and get back something they can put in a briefing.',
      'adumas-mcp is the bridge. It exposes the complaint data to an internal AI assistant through the Model Context Protocol, and it renders the infographic as well as the number, so the answer arrives already in the shape it will be used in.',
    ],
    challenge:
      'Give an AI assistant useful access to production complaint data through narrow, purpose-built tools, and have it produce publication-ready visuals rather than a table someone has to chart afterwards.',
    approach: [
      {
        title: 'Fourteen tools, each with one job',
        body: 'The server exposes 14 MCP tools rather than a single open query endpoint. Each one answers a defined kind of question, which keeps the assistant on paths that are known to return sensible results.',
      },
      {
        title: 'Charts as a tool, not an afterthought',
        body: 'Infographics are generated by the server: choropleth maps for where complaints come from, donut charts for how they split by category, and trend lines for how they move over time.',
      },
      {
        title: 'Same data as the platform',
        body: 'The tools read ADUMAS complaint data directly, so the assistant answers from the platform’s data rather than from an export that goes stale.',
      },
      {
        title: 'Built on the same pattern as my earlier MCP work',
        body: 'It follows the approach of my open-source MCP data analyst: narrow, typed tools that give the agent the shape of the data rather than an unbounded console.',
      },
    ],
    results: [
      { value: '14', label: 'MCP tools', note: 'Each scoped to one kind of question' },
      { value: '3', label: 'infographic types', note: 'Choropleth, donut and trend' },
      { value: 'Internal', label: 'AI assistant', note: 'Answers about complaint data in chat' },
    ],
    lessons: [
      'An assistant that returns a number still leaves the user with work to do. Returning the chart is what turned it from a lookup tool into something people could hand straight to a reader.',
      'More tools with narrower jobs beat one flexible tool. Fourteen is more surface to maintain, but each one is easier to test and harder for a model to misuse.',
    ],
    stack: [
      { group: 'Protocol', items: ['Model Context Protocol', 'MCP Python SDK'] },
      { group: 'Visuals', items: ['Choropleth maps', 'Donut charts', 'Trend charts'] },
      { group: 'Language', items: ['Python'] },
    ],
    links: [],
    privateWork: true,
  },

  /* ------------------------------------------------------------------ */
  'gco-template': {
    tagline:
      'One multi-tenant dashboard template for local governments, migrated off a legacy ERP system and live in two regencies.',
    role: 'AI Native Engineer, full-stack',
    context: [
      'The legacy ERP dashboard system was fragmented: dashboards built separately, so bug handling was slow and inconsistent from one to the next, and every new government meant more of the same.',
      'GCO Template replaces that with one multi-tenant template. A new regency or city is a tenant on the template, not another dashboard to build and maintain on its own.',
    ],
    challenge:
      'Migrate a sprawl of legacy ERP dashboards onto a single multi-tenant template without losing what each government relied on, and make a new deployment a matter of configuration.',
    approach: [
      {
        title: 'Tenancy designed in, not bolted on',
        body: 'One template serves every government as a separate tenant, so a fix made in the template reaches all of them instead of one dashboard at a time.',
      },
      {
        title: 'Maps as a first-class panel',
        body: 'Mapbox carries the spatial views, because most questions a local government asks of its data start with "where". ECharts handles the rest of the panels.',
      },
      {
        title: 'An assistant in the dashboard',
        body: 'An AI assistant is embedded in the template itself, so every tenant gets it without a separate integration and users can ask about the data on the screen they are already looking at.',
      },
      {
        title: 'Migrate, do not rewrite from memory',
        body: 'The template is a migration of the legacy ERP dashboards, carried across onto the new stack, so governments keep the views they already relied on.',
      },
    ],
    results: [
      { value: '4', label: 'governments deployed', note: 'Regency and city governments' },
      { value: '2', label: 'already live', note: 'In production use' },
      { value: '1', label: 'template', note: 'Multi-tenant, replacing the legacy dashboards' },
      { value: 'Embedded', label: 'AI assistant', note: 'Ships in the template, available to every tenant' },
    ],
    lessons: [
      'The cost of fragmentation shows up as bugs, not as code size. A template only pays off when a fix made once is a fix made everywhere, which is why tenancy had to be part of the design rather than added later.',
      'Four deployments and two live is the honest state of a rollout: a template is proven by each government that actually goes live on it, not by the number it is installed for.',
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript', 'Mapbox', 'ECharts'] },
      { group: 'Backend', items: ['FastAPI', 'Multi-tenant'] },
      { group: 'AI', items: ['Embedded AI assistant'] },
    ],
    links: [],
    privateWork: true,
  },

  /* ------------------------------------------------------------------ */
  'sso-onboarding': {
    tagline:
      'Moving seven-plus government applications onto one shared Keycloak sign-on, and agreeing what a role means across all of them.',
    role: 'AI Native Engineer, identity integration',
    context: [
      'Government applications built separately tend to grow separate logins: their own sign-in page, their own role names, their own idea of what an "admin" may do. Each one is reasonable alone; together they make access hard to reason about.',
      'The fix was a shared Keycloak SSO over OIDC. The harder part was not the protocol; it was getting the applications to agree on roles and entitlements once they shared one identity provider.',
    ],
    challenge:
      'Onboard a set of independently built government applications onto one SSO without breaking their existing users, and give roles and entitlements one meaning across all of them.',
    approach: [
      {
        title: 'One identity provider, standard protocol',
        body: 'Each application signs in through the shared Keycloak over OIDC, so authentication is the identity provider’s job and an application only has to trust its tokens.',
      },
      {
        title: 'A standard login page',
        body: 'The login page was standardised across applications, so users meet one familiar sign-in instead of a different screen per system.',
      },
      {
        title: 'Roles with one meaning',
        body: 'Role names were standardised across the estate, so a supervisor in one application is a supervisor in the next and permissions can be reasoned about from one place.',
      },
      {
        title: 'Entitlements decide which apps you see',
        body: 'Which applications a user may open is an entitlement managed centrally, so granting or revoking access is a single change rather than one per system.',
      },
    ],
    results: [
      { value: '7+', label: 'applications onboarded', note: 'Onto one shared SSO' },
      { value: '1', label: 'identity provider', note: 'Keycloak over OIDC' },
      { value: 'Standard', label: 'login, roles and entitlements', note: 'One definition across the estate' },
    ],
    lessons: [
      'SSO is mostly a naming problem. The OIDC wiring is well documented; agreeing what each role is allowed to do across applications built by different people is where the time goes.',
      'Central entitlements are what make offboarding real. Access you can revoke in one place is access you can actually account for.',
    ],
    stack: [
      { group: 'Identity', items: ['Keycloak', 'OIDC', 'SSO'] },
      { group: 'Authorisation', items: ['RBAC', 'Entitlements'] },
    ],
    links: [],
    privateWork: true,
  },

  /* ------------------------------------------------------------------ */
  'cloud-seeding-hunter': {
    tagline:
      'An offline edge-ML classifier, and the Flutter field app that puts it in a pilot’s hands.',
    role: 'ML engineer & mobile developer',
    context: [
      'Cloud-seeding operations happen where the weather is, which in Indonesia usually means somewhere a mobile signal does not reach. A crew in the air or on a remote strip cannot wait on a round trip to a server to find out whether the cloud in front of them is worth seeding.',
      'That one constraint drove the whole design. The model had to run on the device, the app had to work with no connection, and the interface had to be readable by someone who was already busy doing something else.',
    ],
    challenge:
      'Put a usable classification model on a phone that may have no network for an entire sortie, and wrap it in a field app the engineering crew actually wants to open.',
    approach: [
      {
        title: 'Train for the target, not the benchmark',
        body: 'I built and trained the classifier in PyTorch, then converted it to TensorFlow Lite so inference runs on the device. The conversion step is a design constraint rather than an afterthought: model size and operator support decide what architecture is worth training in the first place.',
      },
      {
        title: 'Quantise down to a phone budget',
        body: 'The exported TFLite artifact is quantised so it fits comfortably inside a mobile app bundle and returns a prediction fast enough to feel instant. There is no inference server anywhere in the path.',
      },
      {
        title: 'Build the app around the field, not the demo',
        body: 'I developed the Flutter application end to end, including an interactive geospatial tracking dashboard so the engineering team can see where the aircraft has been and what got classified where.',
      },
      {
        title: 'Assume the network is gone',
        body: 'Every prediction path works offline. Connectivity is a bonus for syncing later, never a prerequisite for the core job.',
      },
    ],
    results: [
      { value: '100%', label: 'offline inference', note: 'No server call in the prediction path' },
      { value: 'On-device', label: 'TFLite runtime', note: 'Quantised from a PyTorch model' },
      { value: 'End-to-end', label: 'ownership', note: 'Model, conversion, app and dashboard' },
    ],
    lessons: [
      'The deployment target belongs in the training decision. Picking an architecture first and worrying about TFLite conversion later is how you end up retraining.',
      'For a field tool, "works with no signal" beats almost any accuracy improvement you could offer instead.',
    ],
    stack: [
      { group: 'Model', items: ['PyTorch', 'TensorFlow Lite', 'Quantisation'] },
      { group: 'App', items: ['Flutter', 'Dart', 'Geospatial tracking'] },
    ],
    links: [],
    privateWork: true,
  },

  /* ------------------------------------------------------------------ */
  'powerbi-dashboard-skill': {
    tagline:
      'An MCP server and an agent skill that build a whole laid-out Power BI report from a semantic model, not one visual at a time.',
    role: 'AI engineer',
    context: [
      'Microsoft’s Power BI Modeling MCP server is good at semantic models, meaning tables, measures and DAX, and it says plainly that it does not touch report metadata. The report-authoring skill alongside it edits reports that already exist, and the template it ships arrives with its charts unbound.',
      'That leaves a gap in the middle. Something still has to decide which fields belong on a dashboard, what the JSON for each visual type looks like when it is actually bound to a query, and where every box sits on the canvas. This is that layer.',
    ],
    challenge:
      'Produce a valid PBIR report from a model description alone, with every visual query-bound, laid out on a grid, themed, and provably correct before anyone opens Power BI.',
    approach: [
      {
        title: 'Two front doors, neither depending on the other',
        body: 'An MCP server whose tools take fields and build the JSON themselves, so the model never writes a `queryState`, and an agent skill that teaches the PBIR format directly with PowerShell helpers. The server needs Node, the scripts do not, and either one is enough on its own.',
      },
      {
        title: 'Build the JSON server-side, because it fails quietly',
        body: 'A caller says what goes on the page; every `queryState`, projection and literal encoding is assembled server-side. Those are the parts that break without complaining: a role name that does not exist, a literal missing its `L` suffix, `active: true` on the wrong projection. Power BI accepts all of it and renders an empty box.',
      },
      {
        title: 'Rank layouts by what the model can actually fill',
        body: 'Model discovery ranks measures and category columns and rejects the identifier-shaped ones, then `recommend_dashboard` scores every layout by how much of it this particular model can fill. The answer is a layout with its arguments already prepared, not a menu.',
      },
      {
        title: 'Fourteen layouts on a 12-column grid',
        body: 'Seven built in, across two deliberately different families, and seven harvested from real reports. `harvest_layout` infers what each visual is for from its type and bindings, rescales the page onto the 1280x720 canvas, snaps it to the grid, and reports how far anything moved. Every harvested layout records its source and licence.',
      },
      {
        title: 'Themes that change more than the hue',
        body: 'Seven presets vary radius, shadow, border weight and page tint together. `set_theme` also repaints every page canvas, because writing the theme alone leaves the page white the moment a different theme is loaded.',
      },
      {
        title: 'See it, then prove it',
        body: 'An HTML wireframe renderer shows the layout without opening Power BI, and validators check bindings, geometry, page indexing and field references. The worked example in the repository passes with zero findings.',
      },
    ],
    results: [
      { value: '16', label: 'MCP tools', note: 'Discovery, building, look, and checking' },
      { value: '14', label: 'layouts', note: '7 built in, 7 harvested from real reports' },
      { value: '7', label: 'themes', note: 'Radius, shadow, border and tint, not just hue' },
      { value: '0', label: 'findings on the worked example', note: 'Every binding and field reference resolves' },
    ],
    lessons: [
      'Power BI fails silently on bad report JSON. A wrong role name or a literal missing its suffix does not raise an error, it renders an empty box, which is the whole reason the tools build the JSON rather than asking a model to write it.',
      'Attribution belongs in the tooling, not in a note afterwards. `harvest_layout` records the source repository and licence of every layout it lifts, because a template with no provenance becomes a problem the first time someone ships it.',
    ],
    stack: [
      { group: 'Server', items: ['Model Context Protocol', 'TypeScript', 'Node 18+'] },
      { group: 'Skill', items: ['Agent skill (SKILL.md)', 'PowerShell 5.1 / 7+'] },
      { group: 'Target', items: ['Power BI PBIR / PBIP', 'Fabric workspace'] },
    ],
    links: [
      {
        label: 'Source on GitHub',
        href: 'https://github.com/yogaibhh/skills-agent-dashboard-powerbi',
        kind: 'github',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'ai-screen-reader': {
    tagline:
      'A cross-platform desktop agent that reads what is on your screen and explains it.',
    role: 'Full-stack / AI engineer',
    context: [
      'Plenty of AI assistants can answer a question you type. Far fewer can answer a question about the thing you are looking at right now, without you having to describe it first.',
      'This desktop agent closes that gap. It captures on-screen visual context by itself and routes it through several LLM providers, so the answer shows up in the same place the work is happening.',
    ],
    challenge:
      'Read and interpret arbitrary on-screen context in real time, across operating systems, while keeping API credentials safe inside a compiled binary that users install themselves.',
    approach: [
      {
        title: 'Pick a shell that ships everywhere',
        body: 'Electron with a React interface, so a single codebase compiles to a cross-platform executable instead of becoming a separate native app per operating system.',
      },
      {
        title: 'Route across three providers',
        body: 'Deepgram, Groq and OpenRouter sit behind one interface. Providers win at different things (transcription, latency, model breadth), and being able to route between them beats being stuck with whichever one you picked first.',
      },
      {
        title: 'Handle credentials like they matter',
        body: 'Distributing a desktop binary means anything bundled at build time is readable by whoever installs it, so credential handling became an architecture question rather than a config file.',
      },
      {
        title: 'Read the screen automatically',
        body: 'The agent captures and interprets visual context on its own. The user never has to describe, crop or paste what they are looking at.',
      },
    ],
    results: [
      { value: '3', label: 'LLM providers', note: 'Deepgram · Groq · OpenRouter' },
      { value: 'Cross-platform', label: 'single binary', note: 'Compiled from one Electron codebase' },
      { value: 'Automatic', label: 'context capture', note: 'No manual describing or pasting' },
    ],
    lessons: [
      'Multi-provider routing is cheap to build early and expensive to retrofit. Abstracting the provider on day one paid for itself the first time one of them changed its terms.',
      'Desktop distribution changes the threat model. What is safe in a server-side app is not safe in a binary sitting on someone else’s laptop.',
    ],
    stack: [
      { group: 'App', items: ['Electron', 'React', 'Cross-platform packaging'] },
      { group: 'AI', items: ['Deepgram', 'Groq', 'OpenRouter'] },
    ],
    links: [],
    privateWork: true,
  },

  /* ------------------------------------------------------------------ */
  'mcp-ai-data-analyst': {
    tagline:
      'Natural-language SQL over a live database, with a sandbox that makes writes physically impossible.',
    role: 'AI engineer',
    context: [
      'Handing an LLM agent direct database access is powerful and dangerous in equal measure. Agents run on natural language, so a prompt injection, a hallucinated query or a plain misunderstanding can turn "analyze my orders" into `DROP TABLE orders`.',
      'The position this project takes is that an analysis agent should be physically incapable of writing to the database, not simply instructed not to. The production version runs against PostgreSQL. The public repository is a runnable SQLite demo, so anyone can clone it and have a queryable database in seconds.',
    ],
    challenge:
      'Give an AI agent real, useful access to production tables through the Model Context Protocol, while guaranteeing that no sequence of tool calls can modify a single row.',
    approach: [
      {
        title: 'Four purpose-built tools, not one SQL hole',
        body: 'The server exposes `list_tables`, `describe_table`, `run_query` and `table_stats` over MCP via stdio. Narrow, typed tools give the agent the shape of the data without handing it an unbounded console.',
      },
      {
        title: 'Layer 1: read-only at the storage layer',
        body: 'The database file opens with the URI flag `mode=ro`, so the process never holds a writable handle in the first place.',
      },
      {
        title: 'Layer 2: read-only at the engine layer',
        body: '`PRAGMA query_only = ON` makes the SQL engine itself refuse data-modifying statements. Every tool call runs on a fresh connection, so the pragma is always reapplied and an earlier call cannot disable it.',
      },
      {
        title: 'Layer 3: validation at the application layer',
        body: 'Comments get stripped by a literal-aware scanner so a write cannot hide behind `/* … */`. Multi-statement smuggling like `SELECT 1; DELETE …` is rejected, the first keyword has to be SELECT, WITH, EXPLAIN or PRAGMA, and PRAGMA assignments are rejected too.',
      },
      {
        title: 'Layer 4: a cap on the context',
        body: 'Results truncate at 200 rows, so one call can neither flood the model’s context window nor pull an entire table out in a single shot. Queries abort after 5 seconds, and table names are matched against the real schema instead of being interpolated into SQL.',
      },
      {
        title: 'Prove it, do not claim it',
        body: 'The smoke test spawns the server as a real MCP subprocess and actively tries `DELETE FROM customers`, `DROP TABLE orders`, multi-statement smuggling and a PRAGMA downgrade. All of them have to be rejected. It ends at 13 passed, 0 failed out of 13 checks.',
      },
    ],
    results: [
      { value: '4', label: 'independent sandbox layers', note: 'Any one failing still leaves the data untouchable' },
      { value: '13/13', label: 'smoke-test checks pass', note: 'Including four real attack attempts' },
      { value: '200', label: 'row cap per call', note: 'Bounds both context blowup and exfiltration' },
      { value: '5s', label: 'query timeout', note: 'Enforced by a SQLite progress handler' },
    ],
    lessons: [
      'Defense in depth only means something if each layer holds on its own. The value here is not that there are four checks, it is that any three of them can fail and the database is still safe.',
      'A security claim you have never attacked is just a hope. Making the test suite actually run `DROP TABLE` is what turned the sandbox from a design note into something I can stand behind.',
    ],
    stack: [
      { group: 'Protocol', items: ['Model Context Protocol', 'MCP Python SDK', 'stdio transport'] },
      { group: 'Data', items: ['PostgreSQL (production)', 'SQLite (public demo)'] },
      { group: 'Language', items: ['Python 3.10+'] },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/yogaibhh/mcp-sqlite-analyst', kind: 'github' },
      { label: 'Model Context Protocol', href: 'https://modelcontextprotocol.io', kind: 'external' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'hermes-agent': {
    tagline:
      'Self-hosting an open-source autonomous agent and wiring it into a real engineering team’s week.',
    role: 'AI Native Engineer, deployment & integration',
    /* This is an integration case study, not an authorship claim: the framework
       is Nous Research's, the rollout is mine. */
    credit: {
      label: 'Framework by Nous Research',
      body: 'Hermes Agent is an open-source, MIT-licensed autonomous agent released by Nous Research in February 2026. This case study covers deploying and integrating it. The framework itself is theirs.',
      href: 'https://github.com/NousResearch/hermes-agent',
    },
    context: [
      'A lot of engineering time goes into work that is repetitive rather than hard. The same report pulled every week, the same checks run before a release, the same context explained again to a chat window that forgot it yesterday.',
      'Hermes Agent is built for that shape of problem. It runs as an always-on self-hosted service instead of a per-session chat tool, keeps a multi-layer memory across sessions, and writes reusable skills from tasks it has already done. That last part is the one that matters here: recurring work gets cheaper every time it runs.',
    ],
    challenge:
      'Take an open-source agent framework from "interesting repo" to something a team leans on during the working day, without sending internal data to somebody else’s cloud.',
    approach: [
      {
        title: 'Self-host so the data stays in',
        body: 'Hermes runs on our own infrastructure rather than as a SaaS subscription. No telemetry and no cloud lock-in, which is the only reason it is viable for internal engineering data at all.',
      },
      {
        title: 'Point it at the models we already use',
        body: 'The framework is provider-agnostic across Nous Portal, OpenRouter, OpenAI or a custom endpoint, and models switch with `hermes model` without a code change. That suits an environment where provider choice moves with cost and availability.',
      },
      {
        title: 'Extend it through MCP',
        body: 'Hermes supports MCP servers, which is exactly where my earlier read-only database work plugs in. The agent gets real query access to internal data through tools that cannot write to it.',
      },
      {
        title: 'Let the recurring work become skills',
        body: 'The learning loop writes a reusable skill after a complex task and refines it during later use. Instead of re-prompting the same workflow every week, the workflow turns into a procedure the agent owns.',
      },
      {
        title: 'Put it where the team already talks',
        body: 'One gateway process reaches Telegram, Discord, Slack, WhatsApp, Signal and the CLI with conversation continuity across all of them, plus a built-in cron scheduler for recurring reports described in plain language.',
      },
      {
        title: 'Put a recurring job on the scheduler',
        body: 'The first production job is complaint auto-disposition for ADUMAS: a cron run every 10 minutes that picks up newly verified complaints and dispositions them to the responsible agency, instead of a person checking the queue.',
      },
    ],
    results: [
      { value: 'Self-hosted', label: 'runtime', note: 'Internal infrastructure, no third-party cloud' },
      { value: '40+', label: 'tools available to the agent', note: 'Plus MCP servers for internal systems' },
      { value: 'Cross-session', label: 'memory', note: 'FTS5 session search with LLM summarisation' },
      {
        value: 'Any model',
        label: 'provider-agnostic',
        note: 'Switched with one command, no code change',
      },
      { value: '80', label: 'complaints auto-dispositioned', note: 'By a 10-minute cron, in its first two weeks' },
    ],
    /* Shown only while running the dev server, so the live page never
       advertises a gap. Replace it with a real figure and a results tile
       once the speed-up has been measured. */
    pendingMetric:
      'Add the measured speed-up on recurring engineering work: which workflows, and how much time they save.',
    lessons: [
      'The interesting part of adopting an agent framework is not the install. It is working out which workflows repeat often enough to be worth turning into a skill.',
      'Self-hosting is what makes an agent usable on internal data. The moment an answer requires shipping context to an outside service, half the useful questions become unaskable.',
    ],
    stack: [
      { group: 'Agent', items: ['Hermes Agent', 'Skills (agentskills.io)', 'MCP servers'] },
      { group: 'Models', items: ['Provider-agnostic', 'OpenRouter', 'OpenAI'] },
      { group: 'Delivery', items: ['Messaging gateway', 'Cron scheduling', 'CLI'] },
    ],
    links: [
      { label: 'Hermes Agent (Nous Research)', href: 'https://github.com/NousResearch/hermes-agent', kind: 'github' },
    ],
    privateWork: true,
  },

  /* ------------------------------------------------------------------ */
  'clean-data-skill': {
    tagline:
      'An agent skill that turns "clean this dataset" into a finished, reproducible pipeline, for almost any kind of data.',
    role: 'AI engineer',
    context: [
      'Data cleaning is the part of the job that never generalises. Every dataset arrives with its own encoding quirk, its own idea of a missing value, its own corrupt file halfway through, and the knowledge of how to handle each one lives in whoever happened to clean that format last.',
      'This skill writes that knowledge down. It profiles the input, chooses rules from documented catalogs, and when it meets a format no catalog covers, it researches the format rather than refusing.',
    ],
    challenge:
      'Clean an arbitrary dataset without supervision, while leaving a reviewer able to see exactly what was changed and why, and without ever putting the original files at risk.',
    approach: [
      {
        title: 'Profile before deciding anything',
        body: 'Deterministic profilers measure the input first: encoding, delimiters, missing values, duplicates and outliers for tabular data, and corruption, blur, silence, exposure, EXIF and GPS, or GeoTIFF tags for media. Measurement is always the same maths, so it is bundled as plain Python rather than left to a model.',
      },
      {
        title: 'Decide from a written catalog',
        body: 'Each data family has its own rule catalog, with thresholds and defaults spelled out in the repository. The rules are reviewable on their own, separately from any run.',
      },
      {
        title: 'Research the formats nobody wrote down',
        body: 'An unfamiliar format, LiDAR, DICOM, GPX tracks, a sensor log, triggers a research track instead of a refusal: official documentation first, then standards bodies, then engineering blogs, with the sources cited in the report.',
      },
      {
        title: 'Emit a script, not just a result',
        body: 'The output is a clean_<name>.py that applies every decision explicitly and runs standalone afterwards. Anyone can read what happened, change one rule, and run it again.',
      },
      {
        title: 'Draw a hard line around the raw data',
        body: 'It runs unsupervised, with no confirmation step per decision, and stays safe because of one rule: the raw input is never modified, moved or deleted. Everything produced lands in a new folder beside it.',
      },
      {
        title: 'Flag what should never be automatic',
        body: 'Every catalog carries a "never automatic" list: imputing missing values, dropping statistical outliers, fuzzy-merging mistyped categories, stripping EXIF and GPS, re-encoding media. Those are reported for a person to decide rather than quietly applied.',
      },
    ],
    results: [
      { value: '20+', label: 'formats handled', note: 'Tabular, image, geospatial, video and audio' },
      { value: '5', label: 'rule catalogs', note: 'Plus a research protocol for everything else' },
      { value: '0', label: 'raw files touched', note: 'Output always lands in a new folder' },
      { value: 'Re-runnable', label: 'output', note: 'A standalone script, a report and the profile' },
    ],
    lessons: [
      'Splitting the work by what is judgement and what is arithmetic is what made this generalise. The profilers are bundled because their measurements never change; rule selection and script generation are left to the model, because that is where each dataset differs.',
      'An automatic cleaner earns trust from what it refuses to do. Imputation and outlier removal change the meaning of the data, so they get flagged rather than applied, and that line is what makes running it unsupervised reasonable.',
    ],
    stack: [
      { group: 'Skill', items: ['Claude Code agent skill', 'SKILL.md router', 'Rule catalogs'] },
      { group: 'Profiling', items: ['Python', 'pandas', 'Media and GeoTIFF profilers'] },
      { group: 'Output', items: ['Generated Python script', 'Markdown report', 'profile.json'] },
    ],
    links: [
      {
        label: 'Source on GitHub',
        href: 'https://github.com/yogaibhh/claude-clean-data-skill',
        kind: 'github',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'build-dashboard-skill': {
    tagline:
      'An agent skill that builds a genuinely interactive Excel dashboard, with the filter engine checked against pandas.',
    role: 'AI engineer',
    context: [
      'Most generated dashboards are pictures of dashboards. The charts are baked, the numbers are fixed, and the moment someone wants last quarter instead of this one, the whole thing has to be built again.',
      'This skill is the sibling of the cleaning one, and it takes the opposite end of the same pipeline: a dataset in, a workbook out that still works after the Python process has exited.',
    ],
    challenge:
      'Produce a dashboard whose filter actually recomputes, in a format the audience already uses, and prove the recomputation is right rather than assuming it.',
    approach: [
      {
        title: 'Classify every column by the role it can play',
        body: 'The profiler sorts columns into date, categorical with cardinality, numeric measure or identifier, then ranks which dimensions would make a good filter. That ranking is what lets the skill work on a dataset it has never seen.',
      },
      {
        title: 'Propose the plan and stop',
        body: 'It posts the KPI cards, the charts, which dimension becomes the filter and which charts stay as a whole-period overview, then waits for confirmation. Composition is a matter of taste, so unlike the cleaning skill this one is deliberately not unsupervised.',
      },
      {
        title: 'Choose a filter mechanism that survives the trip',
        body: 'A data-validation dropdown driving SUMIFS and AVERAGEIFS, rather than native Slicers and PivotTables. Slicers need a real installed Excel driven over COM, are Windows-only, and do not reliably survive conversion to Google Sheets. Dropdowns and formulas do, so one mechanism serves both output targets.',
      },
      {
        title: 'Generate the workbook from a script',
        body: 'The output is a build_dashboard_<name>.py that writes the KPI cards, the native charts, the filter engine, and a sanity check reconciling chart-source sums against the headline KPIs.',
      },
      {
        title: 'Publish without a second integration',
        body: 'Optional publishing goes through a Drive upload, which converts the workbook into a native Google Sheet, so there is no separate Sheets API setup to maintain.',
      },
      {
        title: 'Verify the thing that is easy to fake',
        body: 'The filter engine was checked by driving Excel through COM automation: building a real dashboard, moving the dropdown across three values, forcing recalculation, and confirming every KPI card and chart-source cell matched an independent pandas computation exactly.',
      },
    ],
    results: [
      { value: '2', label: 'output targets', note: 'Excel workbook, and a native Google Sheet' },
      { value: 'Exact', label: 'match against pandas', note: 'Verified by driving Excel over COM' },
      { value: '2', label: 'datasets it generalised to', note: 'FMCG sales and an unrelated helpdesk set' },
      { value: 'Reproducible', label: 'build', note: 'A standalone script per dashboard' },
    ],
    lessons: [
      'The constraint that decided the design was portability, not capability. Slicers are the better Excel feature and the wrong choice here, because they do not survive the conversion to Sheets, and one mechanism working in both places beats two that each work in one.',
      'Testing generated output means testing it where it runs. Reading the formulas would have looked fine; driving Excel and comparing every cell against pandas is what actually showed the filter was correct.',
    ],
    stack: [
      { group: 'Skill', items: ['Claude Code agent skill', 'SKILL.md router', 'Column-role profiler'] },
      { group: 'Build', items: ['Python', 'pandas', 'XlsxWriter', 'openpyxl'] },
      { group: 'Delivery', items: ['Excel', 'Google Sheets via Drive', 'SUMIFS / AVERAGEIFS'] },
    ],
    links: [
      {
        label: 'Source on GitHub',
        href: 'https://github.com/yogaibhh/claude-build-dashboard-skill',
        kind: 'github',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'rag-indonesian-wikipedia': {
    tagline:
      'Question answering over Indonesian Wikipedia, where hybrid retrieval has to beat a random baseline and both of its parts.',
    role: 'AI engineer',
    context: [
      'A retrieval-augmented generation system over 50 Indonesian-language Wikipedia articles about artificial intelligence. It was built to be understood, not just used: every stage runs on its own, and every design decision is explained in the comments of its module.',
      'It also runs with no keys at all. With BM25 only, the whole pipeline works end to end in seconds; a free Jina key turns on semantic search, and a Groq or Claude key turns on written answers.',
    ],
    challenge:
      'Answer questions from a fixed Indonesian corpus, prove the retrieval choice with numbers rather than theory, and never pass on a citation the model made up.',
    approach: [
      {
        title: 'Embed questions and passages differently',
        body: 'Chunks are embedded with Jina v5’s passage task and questions with its query task, because a question rarely looks like the paragraph that answers it. Late chunking sends a whole document in one request, so a chunk that says “this model” keeps its referent.',
      },
      {
        title: 'Fuse by rank, not by score',
        body: 'Cosine scores sit between 0 and 1 while BM25 scores have no upper bound, so adding them would let BM25 win every time. Reciprocal Rank Fusion uses only the ranks, which gives both retrievers an equal vote.',
      },
      {
        title: 'Keep the index in NumPy',
        body: 'At 474 chunks a 474×1024 matrix product takes microseconds. An approximate index such as HNSW would add nothing at this scale except hiding the mechanism.',
      },
      {
        title: 'Verify citations, never trust them',
        body: 'On the Claude path each chunk goes in as a document block with citations enabled, so the API returns the exact text behind each sentence. Groq has no native citations, so its [n] markers are checked in code against the documents actually sent, and out-of-range numbers are reported as fabricated.',
      },
      {
        title: 'Measure against a baseline',
        body: 'Fifteen questions with their answer documents labeled, scored for dense, BM25, hybrid and a random baseline on hit@1, hit@3, hit@5 and MRR.',
      },
    ],
    results: [
      { value: '100%', label: 'hit@1, hybrid', note: 'Dense and BM25 each reach 93% on the same 15 questions' },
      { value: '1.000', label: 'MRR, hybrid', note: 'Dense 0.967, BM25 0.956, random baseline 0.033' },
      { value: '474', label: 'chunks indexed', note: 'From 50 Indonesian Wikipedia articles' },
      { value: '67', label: 'tests', note: 'Chunking, three search modes, RRF, citation checks, the UI. None call an API' },
    ],
    lessons: [
      'Hybrid won for the reason it should: dense and BM25 each missed different questions, and fusion closed both gaps. That is the case for fusing rather than picking one.',
      'An MRR of 1.000 means this eval set is saturated and can no longer tell the next improvement apart. Several questions also share words with their article titles, which favours BM25, so the set needs harder, paraphrased questions to stay useful.',
    ],
    stack: [
      { group: 'Retrieval', items: ['Jina v5 embeddings', 'BM25', 'Reciprocal Rank Fusion', 'NumPy'] },
      { group: 'Generation', items: ['Claude API citations', 'Groq API'] },
      { group: 'App', items: ['Python', 'Streamlit', 'pytest'] },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/yogaibhh/Learn-RAG', kind: 'github' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'cloudflare-image-gen-mcp': {
    tagline:
      'A free default provider for an image-generation MCP server, so Claude Code can make UI assets without a per-image bill.',
    role: 'AI engineer',
    context: [
      'The goal was to generate UI assets, such as hero images, illustrations, empty states and textures, straight from Claude Code, without paying per image and without the generic AI look.',
      'guinacio/claude-image-gen already shipped a skill, a CLI and an MCP server in one MIT-licensed plugin, but its only providers, Gemini and OpenAI, have no free API tier. Of the options checked in October 2026, Cloudflare Workers AI was the only realistic free API.',
    ],
    challenge:
      'Add a free provider to an existing MCP server without breaking its Gemini and OpenAI paths, and make the images it produces look designed rather than generated.',
    approach: [
      {
        title: 'Check the free tiers before writing code',
        body: 'Gemini, OpenAI, Cloudflare, Pollinations and local models were compared on what their free tier really allows, and four existing Cloudflare MCP servers were evaluated. Each fell short on licence, on saving files to disk, or on needing a self-deployed Worker, so extending the existing plugin was less work and kept its skill, CLI, file saving and tests.',
      },
      {
        title: 'Route by model name',
        body: 'Any @cf/* model name goes to the new Cloudflare client, and FLUX.2 klein 4B becomes the default. The klein models take up to four reference images, scaled down automatically to fit the API’s limit.',
      },
      {
        title: 'Rewrite the skill around art direction',
        body: 'The image-generation skill now starts from the project’s design tokens, bans the usual visual clichés, keeps text out of images and keeps a set of assets consistent.',
      },
      {
        title: 'Test against the live API and write down what broke',
        body: 'Hero images, a texture, an empty state and an onboarding illustration were generated against the real API, with timings and failures recorded in the research notes.',
      },
    ],
    results: [
      { value: '~95', label: 'free images a day', note: 'FLUX.2 klein 4B on the free allocation, estimated from per-tile pricing' },
      { value: '5', label: 'Cloudflare models wired in', note: 'FLUX.2 klein 4B and 9B, FLUX.1 schnell, Lucid Origin, Phoenix 1.0' },
      { value: '<30%', label: 'of a day’s free quota', note: 'Used by about ten live test images' },
      { value: '4', label: 'existing servers evaluated', note: 'None fit: licence, file saving or a self-hosted Worker' },
    ],
    lessons: [
      'Reference images on the klein models carry composition, not just style: asking for a close-up “in the style of” a hero image returned nearly the same room. For a different framing, a written style block works better than a reference.',
      'FLUX has no negative prompt, so “no text” tends to add text. Describing what is actually in the frame, with real materials, light direction and the project’s hex palette, is what removes the slop.',
    ],
    stack: [
      { group: 'Server', items: ['TypeScript', 'Node.js', 'Model Context Protocol'] },
      { group: 'Models', items: ['Cloudflare Workers AI', 'FLUX.2 klein'] },
      { group: 'Claude Code', items: ['Agent Skills', 'Plugin marketplace'] },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/yogaibhh/claude-mcp-cloudflare-image-gen-free-model', kind: 'github' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'telco-churn-prediction': {
    tagline:
      'Ranking 7,043 subscribers by churn risk, and finding out a regularised linear model beats both ensembles.',
    role: 'Data scientist',
    context: [
      'Churn is one of the most expensive problems a subscription business has. Winning a new telecom customer costs far more than keeping one you already have, so spotting who is about to leave before they cancel means the retention budget goes to targeted offers instead of being sprayed at everyone.',
      'The project answers two questions rather than one. Who is likely to churn, and why, in terms a retention team can act on.',
    ],
    challenge:
      'Build a leak-free classifier on the IBM Telco dataset (7,043 customers, 26.5% churn) that ranks risk well and explains itself.',
    approach: [
      {
        title: 'Explore before modelling',
        body: 'Churn rate by contract, tenure, internet service and payment method, spending distributions, and numeric correlations. The signal turned out to be concentrated and legible rather than subtle.',
      },
      {
        title: 'Keep the pipeline leak-free',
        body: 'A single `ColumnTransformer` inside an sklearn `Pipeline`, so every transform fits on training folds only and nothing leaks into cross-validation or the test set. The `TotalCharges` blanks (11 brand-new customers) get coerced to NaN and median-imputed inside the pipeline, not before it.',
      },
      {
        title: 'Compare three models honestly',
        body: 'Stratified 80/20 split, model selection on 5-fold stratified CV ROC-AUC over the training set, and final numbers reported on the held-out test set only. Logistic regression, random forest and hist gradient boosting all run through the same pipeline.',
      },
      {
        title: 'Explain with permutation importance',
        body: 'I measured the mean drop in test ROC-AUC when each feature is shuffled. That gives drivers in the model’s own terms instead of coefficients that need a paragraph of caveats.',
      },
    ],
    results: [
      { value: '0.8419', label: 'test ROC-AUC', note: 'Logistic regression, held-out set' },
      { value: '0.8462', label: 'CV ROC-AUC', note: '±0.0126 over 5 stratified folds' },
      { value: '7,043', label: 'customers', note: '26.5% churned, moderately imbalanced' },
      { value: '0.168', label: 'top driver importance', note: 'Tenure, by permutation importance' },
    ],
    findings: [
      { label: 'Tenure 0 to 6 months', value: '52.9%', note: 'Against 9.5% at 49 to 72 months. Risk is front-loaded' },
      { label: 'Electronic check payment', value: '45.3%', note: '18.7pp above the 26.5% baseline' },
      { label: 'Month-to-month contract', value: '42.7%', note: 'Against 11.3% and 2.8% on 1- and 2-year terms' },
      { label: 'Fiber-optic internet', value: '41.9%', note: 'Roughly twice the DSL rate' },
      { label: 'No online security', value: '41.8%', note: '15.2pp above baseline' },
    ],
    lessons: [
      'Logistic regression won on both CV and test ROC-AUC. After one-hot encoding this signal is mostly linear and additive, and neither ensemble gained anything that survived the held-out evaluation. A well-regularised linear baseline is hard to beat on small and medium tabular problems, and it is cheaper to run and far easier to explain.',
      'The strongest finding is operational rather than statistical. Risk is concentrated in the first six months, so retention effort is worth spending at onboarding instead of at the cancellation screen.',
    ],
    stack: [
      { group: 'Modelling', items: ['scikit-learn', 'Pipeline + ColumnTransformer', 'Permutation importance'] },
      { group: 'Analysis', items: ['Python', 'pandas', 'matplotlib'] },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/yogaibhh/telco-churn-prediction', kind: 'github' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'chinook-sql-analytics': {
    tagline:
      'Twelve business questions answered in plain SQL, with CTEs, window functions, and 43% dead stock.',
    role: 'Data analyst',
    context: [
      'The Chinook database models a digital music store: a catalog of artists, albums and tracks sold worldwide through invoices handled by support reps. I treated it the way an analyst treats a real commerce dataset and asked what a store manager would ask.',
      'Every analysis lives in a plain `.sql` file so each query can be read, reviewed and reused on its own. The Python layer only orchestrates. It runs each query, saves the full result to CSV, and draws the charts.',
    ],
    challenge:
      'Answer twelve real business questions across revenue, customers, catalog and sales-team performance, in SQL someone else can audit line by line.',
    approach: [
      {
        title: 'One question, one file',
        body: 'Twelve standalone SQL files, each answering a single business question. No monolithic script, because the artifact here is the query and it has to survive being read.',
      },
      {
        title: 'Use the real toolkit',
        body: 'CTEs, window functions (LAG for month-on-month, ROW_NUMBER for top-per-group, SUM OVER for running totals), correlated EXISTS subqueries, CASE pivots, and joins across up to five tables.',
      },
      {
        title: 'Keep it reproducible with zero setup',
        body: 'SQLite keeps the project self-contained. The database is a single 1 MB file committed to the repo, so anyone can clone and reproduce every number without standing up a server, and it still supports modern SQL so nothing had to be dumbed down.',
      },
      {
        title: 'Let the runner do only orchestration',
        body: 'A small Python runner executes each query with pandas, prints a preview, exports the full result, and renders the summary charts.',
      },
    ],
    results: [
      { value: '12', label: 'business questions', note: 'Each one a standalone, reviewable SQL file' },
      { value: '43.4%', label: 'of catalog never sold', note: '1,519 of 3,503 tracks. Heavy over-assortment' },
      { value: '$2,328.60', label: 'revenue analysed', note: '412 invoices over five years' },
      { value: '11', label: 'tables joined across', note: 'Sales, customers, staff and catalog' },
    ],
    findings: [
      { label: 'Rock’s share of revenue', value: '35.5%', note: '$826.65 from 835 tracks sold' },
      { label: 'Top 4 genres combined', value: '73.5%', note: 'Revenue is highly concentrated' },
      { label: 'USA share', value: '22.5%', note: '$523.06 from 13 customers. North America is 35.5%' },
      { label: 'Top artist', value: '$138.60', note: 'Iron Maiden, about 31% ahead of U2' },
      { label: 'Repeat rate', value: '100%', note: 'All 59 customers reordered, which says more about the dataset than about loyalty' },
    ],
    lessons: [
      'Dead stock was the most actionable finding and the least glamorous one. 43.4% of the catalog has never sold a unit, and even in the best-selling genre it is 42.6%. That is an assortment decision hiding inside a revenue dashboard.',
      'Noticing that every single customer is a repeat customer matters more than reporting it. A 100% repeat rate is a property of a synthetic dataset, not evidence of loyalty, and an analyst who does not say so is setting up a false conclusion downstream.',
    ],
    stack: [
      { group: 'SQL', items: ['SQLite', 'CTEs', 'Window functions', 'CASE pivots'] },
      { group: 'Orchestration', items: ['Python', 'pandas', 'matplotlib'] },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/yogaibhh/chinook-sql-analytics', kind: 'github' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'weather-etl-pipeline': {
    tagline:
      'A production-shaped ETL pipeline with retry, quality gates, idempotent upserts and tests, and no orchestration framework in sight.',
    role: 'Data engineer',
    context: [
      'This pipeline pulls daily weather history for five Indonesian cities from the Open-Meteo archive, validates it against physical plausibility rules, and loads it into a local SQLite warehouse on a star schema. A separate analysis consumer then queries that warehouse in plain SQL.',
      'The subject matter is deliberate. My degree is in applied meteorology, so the validation thresholds, the WMO wet-day convention and the monsoon seasonality in the charts are things I can check on domain grounds instead of guessing at.',
    ],
    challenge:
      'Show ETL fundamentals end to end: extraction that survives a flaky API, transforms that reject bad physics, and loads you can safely run twice, without hiding behind Airflow.',
    approach: [
      {
        title: 'Extract with retry and archive the raw truth',
        body: 'An HTTP client with retry and backoff against the Open-Meteo archive API, writing the untouched JSON response to `data/raw/` before anything transforms it. If the transform turns out to be wrong, the source is still sitting there.',
      },
      {
        title: 'Gate on physics, not on nulls',
        body: 'Six data-quality rules, each reporting a per-city count of what it rejected: required completeness, temperature within -10 to 45 °C for tropical Indonesia, `temp_min <= temp_max` internal consistency, precipitation 0 to 600 mm/day, wind 0 to 250 km/h where present, and one row per city-day.',
      },
      {
        title: 'Derive columns the domain actually uses',
        body: '`temp_range_c` as the diurnal range, and `is_rainy_day` at the WMO 1.0 mm wet-day threshold. That is the convention, not an arbitrary cutoff I picked.',
      },
      {
        title: 'Load idempotently on a star schema',
        body: 'One dimension (`dim_city`) and one fact table (`fact_weather_daily`) with a composite primary key of city and date, loaded by UPSERT with a `loaded_at_utc` audit column. Re-running the pipeline converges instead of duplicating.',
      },
      {
        title: 'Fail one city, not the run',
        body: 'The orchestrator runs extract, transform and load per city, logs to console and file, and keeps going when one city fails, while the process exit code still reflects whether everything succeeded.',
      },
    ],
    results: [
      { value: '17', label: 'unit tests', note: 'Covering the transform and its quality gates' },
      { value: '4,560', label: 'daily rows loaded', note: '912 days across 5 Indonesian cities' },
      { value: '6', label: 'data-quality gates', note: 'Each reporting a per-city rejection count' },
      { value: '0', label: 'rows dropped in the full run', note: 'Clean source, but the gates are test-covered' },
    ],
    lessons: [
      'Idempotency is the property that makes a pipeline safe to operate. A load you can re-run without thinking is the difference between fixing a bad day with one command and reconciling duplicates by hand.',
      'All 912 days per city passed every check, which is the awkward case for quality gates: they look like dead code right up until the source degrades. Unit-testing the gates themselves is what keeps them honest while nothing is failing.',
    ],
    stack: [
      { group: 'Pipeline', items: ['Python', 'pandas', 'requests + backoff'] },
      { group: 'Warehouse', items: ['SQLite', 'Star schema', 'Idempotent UPSERT'] },
      { group: 'Quality', items: ['pytest', 'Structured logging'] },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/yogaibhh/weather-etl-pipeline', kind: 'github' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'indonesia-earthquake-analysis': {
    tagline:
      'Eleven years of seismicity, a Gutenberg-Richter fit, and subduction zones drawn by nothing but epicentres.',
    role: 'Data analyst',
    context: [
      'Indonesia sits on the most seismically active stretch of the Ring of Fire. The Indo-Australian Plate converges with the Sunda Plate at 6 to 7 cm per year along the Java Trench, and the east of the country is a collision zone between four plates.',
      'That produces roughly 850 to 1,100 earthquakes of M 4.5 or greater every year, from shallow megathrust events near the trench to some of the deepest earthquakes on Earth beneath the Banda Sea. It is an ideal natural laboratory for earthquake statistics, and the stakes are not academic.',
    ],
    challenge:
      'Characterise the whole earthquake population, statistically and spatially, from a public catalog, in a way anyone can reproduce.',
    approach: [
      {
        title: 'Collect around the API’s limits',
        body: 'The USGS FDSN service caps responses at 20,000 events per request, so the fetcher downloads the catalog in one-year chunks, concatenates them, deduplicates by event ID, and writes a single combined snapshot. That snapshot is committed, so the analysis reproduces without hitting the API again.',
      },
      {
        title: 'Fit the frequency-magnitude law',
        body: 'I fitted the Gutenberg-Richter relation to the cumulative frequency-magnitude curve, which is linear on a log scale across three orders of magnitude, and reported both the least-squares and the Aki maximum-likelihood estimates rather than just the flattering one.',
      },
      {
        title: 'Profile depth against the slab',
        body: 'Binning events into shallow, intermediate and deep recovers the bimodal structure produced by the steeply dipping slab beneath the Banda and Flores Seas.',
      },
      {
        title: 'Map with no basemap',
        body: 'Plotting epicentres alone, coloured by depth, makes the Sunda arc coastlines appear on their own. The slab images itself in map view as events deepen northeastward from the trench.',
      },
    ],
    results: [
      { value: '10,294', label: 'events analysed', note: 'M ≥ 4.5, Jan 2015 to Jul 2026' },
      { value: '1.07', label: 'Gutenberg-Richter b-value', note: '±0.02 least squares, Aki MLE 1.26' },
      { value: '868', label: 'events per full year', note: 'Peak 1,141 in 2019, trough 681 in 2016' },
      { value: '69 / 28 / 3.4%', label: 'shallow / intermediate / deep', note: 'Under 70 km, 70 to 300 km, over 300 km' },
    ],
    findings: [
      { label: 'Largest in catalog', value: 'M 7.8', note: '7 June 2026, Mindanao, depth 57 km' },
      { label: 'Largest in Indonesia', value: 'M 7.6', note: 'Tanimbar Islands, 9 Jan 2023, depth 105 km' },
      { label: 'Busiest month', value: '233 events', note: 'June 2026, an aftershock sequence' },
      { label: 'Long-term trend', value: 'None', note: 'Annual counts move between 680 and 1,140 with no drift' },
    ],
    lessons: [
      'A b-value near 1 is the textbook value for tectonic regions, and it carries a concrete meaning: every one-unit step down in magnitude brings roughly ten times more earthquakes. The fit is not the finding, the exponent is.',
      'The spikes in monthly activity are aftershock sequences, not seasonality. Resisting the urge to read a cycle into a time series is most of the work in catalog analysis.',
    ],
    stack: [
      { group: 'Data', items: ['USGS FDSN API', 'Chunked collection', 'Committed snapshot'] },
      { group: 'Analysis', items: ['Python', 'pandas', 'NumPy', 'matplotlib'] },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/yogaibhh/indonesia-earthquake-analysis', kind: 'github' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'fmcg-excel-dashboard': {
    tagline:
      '190,754 rows of FMCG sales turned into a real Excel dashboard, generated by a script instead of by hand.',
    role: 'Data analyst',
    context: [
      'A simulated FMCG company sells a 30-SKU portfolio across three channels and three regions. Management wants one workbook that answers how revenue is trending, where it comes from, and whether promotions actually pay off.',
      'Excel is the deliberate target, because it is where this audience already works. The interesting constraint was making an Excel dashboard that is fully reproducible rather than a hand-built file nobody can rebuild.',
    ],
    challenge:
      'Produce a genuinely interactive Excel dashboard with native charts, KPI cards and working filters, from a reproducible Python pipeline, with every insight computed rather than typed.',
    approach: [
      {
        title: 'Three scripts, one command each',
        body: 'Download the Kaggle dataset, clean and aggregate it, then generate the workbook with XlsxWriter. Anyone can rebuild the whole dashboard from raw data with three commands.',
      },
      {
        title: 'Make the cleaning decisions explicit',
        body: 'Dropped 3 rows with negative units sold, floored negative stock and delivery values at zero, derived revenue and calendar columns, and flagged stock-outs. All of it documented in an About sheet inside the workbook itself.',
      },
      {
        title: 'Build real interactivity, not pictures of it',
        body: 'Five KPI cards and six native Excel charts, with a dropdown-driven filter wired to SUMIFS and AVERAGEIFS formulas, so the workbook stays interactive long after the Python process has exited.',
      },
      {
        title: 'Compute the insights, do not write them',
        body: 'The Insights sheet holds seven written business findings, and the pipeline calculates every one of them from the data rather than having me type a conclusion.',
      },
      {
        title: 'Colour on purpose',
        body: 'An accessible, colourblind-validated palette. An ordinal blue ramp encodes year order and fixed categorical hues encode channel identity.',
      },
    ],
    results: [
      { value: '190,754', label: 'clean records', note: 'SKU × day × channel × region, 2022 to 2024' },
      { value: '1 script', label: 'to rebuild everything', note: 'Raw download, cleaned data, finished workbook' },
      { value: '6', label: 'native Excel charts', note: 'Plus 5 KPI cards and a working filter' },
      { value: '9', label: 'sheets in the workbook', note: 'Dashboard, Insights, 5 source tables, Data, About' },
    ],
    findings: [
      { label: 'Promotion impact', value: '+95%', note: 'Units per day. 25.6% of revenue from 14.9% of trading days' },
      { label: 'E-commerce growth', value: '+168%', note: '2024 against 2022, the fastest-growing channel' },
      { label: 'Yogurt revenue share', value: '41.2%', note: 'Top 3 categories account for 79.7%' },
      { label: 'Stock-outs', value: '2.0%', note: '3,860 SKU-days of lost-sales opportunity' },
      { label: '2024 vs 2023 revenue', value: '-1.0%', note: 'A decline after the 2022 to 2023 ramp' },
    ],
    lessons: [
      'Writing the caveat into the deliverable is part of the deliverable. 2022 starts on 21 January with a smaller active portfolio, so year-on-year totals are not directly comparable, and that belongs in the workbook rather than in a follow-up email.',
      'Reproducibility is what separates a dashboard from a screenshot. If rebuilding it means a person repeating forty clicks, the analysis has a shelf life.',
    ],
    stack: [
      { group: 'Pipeline', items: ['Python', 'pandas', 'XlsxWriter'] },
      { group: 'Delivery', items: ['Excel', 'SUMIFS / AVERAGEIFS', 'Native charts'] },
    ],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/yogaibhh/fmcg-dashboard-excel-testing', kind: 'github' },
    ],
  },
}

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null
}

export default caseStudies
