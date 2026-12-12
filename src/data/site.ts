/**
 * All site content lives here. Source: the "Me" page in Notion.
 *
 * Content rules (from the Notion page):
 * - No user counts, speed-up percentages or "large-scale" claims. No formal
 *   measurements were taken, so outcomes are written qualitatively.
 * - Use real job titles in the experience section.
 * - Ekam is "in development": list only what is built, mark the rest as planned.
 * - Infrastructure setup (networking, IAM, deploy pipeline) was done by the
 *   senior engineer, so it is not claimed here.
 *
 * Fields marked TODO are placeholders. Empty strings hide the related UI.
 */

export type Accent = 'violet' | 'teal' | 'orange' | 'yellow' | 'pink' | 'lime';

export const profile = {
  name: 'Parimal Savaj', // TODO: confirm spelling (taken from the GitHub handle)
  firstName: 'Parimal',
  initials: 'PS',
  role: 'AI Product Engineer',
  headline: 'Backend & AI systems engineer',
  company: 'Avesta Technology',
  location: '', // TODO: for example "Ahmedabad, India". Empty hides it.
  email: '', // TODO: your email. Empty hides the email links and copy button.
  resume: '', // TODO: put resume.pdf in /public and set this to "/resume.pdf".
  experienceLine: '2+ years of experience including internship',
  bio: 'AI Product Engineer at Avesta Technology. I build backends in Node.js and TypeScript on AWS, and the LLM pipelines that run on top of them.',
  availability: 'Open to backend and AI backend roles',
};

export const socialLinks: { label: string; href: string }[] = [
  { label: 'GitHub', href: 'https://github.com/parimalSavaj' },
  // TODO: add your LinkedIn URL, for example:
  // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
];

export const seo = {
  title: `${profile.name} · ${profile.role}`,
  description:
    'Parimal Savaj builds backend systems and LLM pipelines with Node.js, TypeScript, AWS, PostgreSQL and ClickHouse. Case studies from MetricSense, Efficia and Ekam.',
};

export const hero = {
  greeting: 'Hello!',
  intro: "I'm",
  title: 'AI Product Engineer · Backend & AI systems',
  eyebrow: profile.availability,
  lead: 'I build the backend',
  middle: 'that AI products',
  accent: 'run on.',
  summary:
    'I built the MetricSense backend from scratch: ingestion, background jobs on AWS, LLM analysis with schema-checked output, and analytics on ClickHouse. These days I am an AI Product Engineer, working on evaluation, MCP, and context and memory for AI workflows.',
};

/** Short facts that scroll under the hero. Facts only, no invented numbers. */
export const facts: string[] = [
  'Built the MetricSense backend from scratch',
  'In-house auth with refresh-token rotation',
  'PostgreSQL for transactions, ClickHouse for analytics',
  'Step Functions to get past the 15-minute Lambda limit',
  'MCP server for Claude Code',
  'Model and prompt evaluation feature',
  'LangChain → Vercel AI SDK migration',
];

export interface Decision {
  title: string;
  choice: string;
  why: string;
}

export interface Incident {
  title: string;
  symptom: string;
  cause: string;
  fix: string;
  tags: string[];
  accent: Accent;
}

export interface CaseStudy {
  slug: string;
  index: string;
  name: string;
  kind: 'Company' | 'Personal project';
  status: string;
  accent: Accent;
  visual: 'metricsense' | 'efficia' | 'ekam';
  tagline: string;
  summary: string;
  link?: { label: string; href: string };
  period: string;
  role: string;
  stack: string[];
  outcome: string;
  /** Case-study page content */
  problem: string;
  contribution: string[];
  built?: string[];
  planned?: { phase: string; items: string[] }[];
  decisions?: Decision[];
  reliability?: { scenario: string; handling: string }[];
  scopeNote?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'metricsense',
    index: '01',
    name: 'MetricSense',
    kind: 'Company',
    status: 'Live in production',
    accent: 'violet',
    visual: 'metricsense',
    tagline: 'An AI analytics platform for unstructured data.',
    summary:
      'Businesses connect app reviews, calls, AI agent chats, tickets and surveys. LLMs analyse them with prompts the user writes, and the results show up in dashboards. I built the backend from scratch.',
    link: { label: 'metricsense.ai', href: 'https://metricsense.ai/' },
    period: 'Avesta Technology',
    role: 'First backend developer. Built most of the backend and core features.',
    stack: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'ClickHouse', 'AWS Lambda', 'SQS', 'Step Functions', 'Vercel AI SDK', 'Jest'],
    outcome: 'A production B2B backend with three data-source types, async AI processing and analytics dashboards.',
    problem:
      'Conversations, reviews and customer feedback arrive from many different sources, which makes them hard to understand together. MetricSense pulls that data in, runs AI analysis with user-defined prompts, and turns the results into insights and dashboards.',
    contribution: [
      'Set up the Node.js, TypeScript and Express backend and its structure, and built the REST APIs.',
      'Built login and permissions in-house: short-lived JWT access tokens, refresh tokens stored as SHA-256 hashes with rotation, Google OAuth, and four roles that can differ per organization.',
      'Built the three data-source types: Google Play Store sync, CSV import through S3 presigned URLs, and the Ingest API with its WhatsApp option.',
      'Built background pipelines on SQS, Lambda and Step Functions, with ingestion and analysis kept as separate workflows.',
      'Built LLM analysis with custom prompts. Users bring their own encrypted provider keys, and output is validated against a schema.',
      'Designed the PostgreSQL schema (raw SQL, no ORM) and the ClickHouse analytical schema, including partitioning, ordering keys and views.',
      'Built an MCP server so users can work with chats, dashboards, workspaces and insights from Claude Code, using their existing login and permissions.',
      'Built and run the evaluation feature that compares models and prompts on the same data.',
      'Built the admin-panel backend that lists failed jobs and ingestion runs per organization.',
    ],
    decisions: [
      {
        title: 'Two databases, two jobs',
        choice: 'PostgreSQL for application data, ClickHouse for analytics.',
        why: 'ClickHouse’s column storage suits large aggregations and dashboard queries. Keeping them apart lets the app and the analytics each run efficiently.',
      },
      {
        title: 'Long-running API on EC2, background work on Lambda',
        choice: 'A hybrid: the main API runs continuously on EC2 in Docker, and async work runs on SQS and Lambda.',
        why: 'The API stays responsive while heavy ingestion and analysis run on their own.',
      },
      {
        title: 'Step Functions for bulk analysis',
        choice: 'Split long analysis jobs into steps instead of one Lambda.',
        why: 'Some bulk jobs went past Lambda’s 15-minute limit. With Step Functions, a large job is no longer limited by one Lambda execution.',
      },
      {
        title: 'ReplacingMergeTree over MergeTree',
        choice: 'Switched the ClickHouse table engine.',
        why: 'Re-analysis inserted a second copy of each row. ReplacingMergeTree removes the older versions during merges, so reruns are safe.',
      },
      {
        title: 'Retry only what can succeed',
        choice: 'Retry rate limits, 5xx errors and timeouts with backoff. Never retry bad input, auth errors or constraint violations.',
        why: 'Permanent failures are marked failed with a reason and shown to users and admins, instead of being retried.',
      },
    ],
    reliability: [
      { scenario: 'LLM call fails', handling: 'Backoff on 429, 5xx and timeouts. Invalid output is retried a few times. Status is tracked per item, so one bad item never fails the batch.' },
      { scenario: 'Ingestion fails', handling: 'A sync checkpoint per source lets a retry resume. Records are deduplicated on the external ID.' },
      { scenario: 'Background job fails', handling: 'SQS dead-letter queue, plus a job status record (queued, running, succeeded, failed) with the reason.' },
      { scenario: 'Step Functions fails', handling: 'Retry and Catch states. The failure handler sends an email alert.' },
      { scenario: 'After retries run out', handling: 'Users see the job as failed. Admins see it per organization in the admin panel and can retry it. Writes are idempotent, so reruns are safe.' },
    ],
    scopeNote:
      'My senior engineer set up the infrastructure (EC2 networking, IAM, security groups) and the Git-push deploy pipeline. Major decisions were discussed with them first.',
  },
  {
    slug: 'efficia',
    index: '02',
    name: 'Efficia',
    kind: 'Company',
    status: 'Live in production',
    accent: 'teal',
    visual: 'efficia',
    tagline: 'An AI workflow automation platform.',
    summary:
      'Businesses build AI-powered workflows without coding each automation. I helped move the AI layer from LangChain to the Vercel AI SDK, then worked on context and memory management.',
    link: { label: 'avestalabs.ai/efficia', href: 'https://avestalabs.ai/agent-os-platform#efficia' },
    period: 'Avesta Technology',
    role: 'Team member on the AI migration. Owner of context and memory work.',
    stack: ['Node.js', 'TypeScript', 'Vercel AI SDK', 'Redis'],
    outcome: 'AI workflows that keep prompts within the model’s token limit and remember useful facts between runs.',
    problem:
      'Long-running AI workflows build up conversation history and tool output until prompts no longer fit the model’s context window. Without memory, they also forget what they learned in earlier runs.',
    contribution: [
      'Worked with the team to migrate the AI workflow feature from LangChain to the Vercel AI SDK. I wrote code and brought my Vercel AI SDK experience from MetricSense to the design discussions.',
      'Token-budget trimming: keep the newest messages and drop older ones, so the prompt fits the context window.',
      'History summarizing: replace older conversation with a short summary, so the model keeps the key facts at a lower token cost.',
      'Long-term memory: store useful facts and add them to later prompts. Redis is used for caching and conversation memory.',
      'Tool-result truncation: shorten large tool or API outputs before they go back to the model.',
      'Fixed backend bugs and investigated issues in existing features.',
    ],
    scopeNote:
      'Not my part of Efficia: tool calling, the agent steps that decide the next action, and MCP support.',
  },
  {
    slug: 'ekam',
    index: '03',
    name: 'Ekam',
    kind: 'Personal project',
    status: 'In development',
    accent: 'orange',
    visual: 'ekam',
    tagline: 'A multi-tenant AI knowledge platform.',
    summary:
      'Businesses upload documents and web pages, then ask questions and get answers based only on their own data. I am building it alone to learn RAG end to end. The foundation is built and the RAG pipeline is next.',
    link: { label: 'GitHub', href: 'https://github.com/parimalSavaj/Ekam' },
    period: 'Side project',
    role: 'Sole developer.',
    stack: ['Next.js', 'Express', 'TypeScript', 'PostgreSQL', 'Docker Compose', 'Better Auth'],
    outcome: 'Login, multi-tenant workspaces, knowledge bases, source storage and a safe migration runner are built.',
    problem:
      'Teams want answers drawn only from their own documents, with sources they can check. That needs strict tenant isolation from the very first table.',
    contribution: [
      'Next.js frontend and an Express and TypeScript API, kept as separate repositories joined as Git submodules.',
      'Self-hosted auth inside Express with Better Auth: Google login, HttpOnly session cookies, session listing and revocation, and account deletion. Google tokens are encrypted at rest.',
      'A custom SQL migration runner: one transaction per file, a PostgreSQL advisory lock, and checksums. It refuses to run if an applied file changed or went missing, and a failed migration blocks API startup.',
    ],
    built: [
      'Login and user accounts',
      'Workspaces: create, list, rename and delete, private to the owner',
      'Knowledge bases',
      'Source storage for PDFs, web pages and text files',
      'Migration runner',
    ],
    planned: [
      { phase: 'Phase 1 · Core RAG', items: ['Document processing and chunking', 'Embeddings in pgvector', 'Semantic search', 'Chat with citations and streaming'] },
      { phase: 'Phase 2 · Better answers', items: ['Hybrid search and reranking', 'Query rewriting', 'No-answer detection', 'OCR and model switching'] },
      { phase: 'Later', items: ['Permission-aware retrieval', 'RAG evaluation', 'Prompt-injection defenses', 'Tool calling and MCP'] },
    ],
    scopeNote: 'Runs locally with Docker Compose. No tests yet; they come after the first build stage. The RAG features are planned, not built.',
  },
];

/** "Production notes": real problems, written like short postmortems. */
export const incidents: Incident[] = [
  {
    title: 'Bulk analysis hit the Lambda wall',
    symptom: 'Bulk AI analysis jobs started running past Lambda’s 15-minute limit.',
    cause: 'The whole analysis ran inside a single Lambda execution.',
    fix: 'Split the workflow into Step Functions states, each one short and retryable.',
    tags: ['AWS', 'Step Functions'],
    accent: 'violet',
  },
  {
    title: 'Re-analysis doubled the data',
    symptom: 'Running analysis on the same data again created duplicate rows and skewed dashboards.',
    cause: 'MergeTree keeps every inserted row.',
    fix: 'Moved to ReplacingMergeTree, which drops older versions during merges.',
    tags: ['ClickHouse'],
    accent: 'teal',
  },
  {
    title: 'One WhatsApp chat, a huge token bill',
    symptom: 'Token logs showed some long WhatsApp conversations costing far more than expected.',
    cause: 'WhatsApp gives one session ID for a whole continuous conversation.',
    fix: 'Split conversations into sessions on long silences, or when the LLM detects a change of topic or goal.',
    tags: ['LLM cost', 'Sessions'],
    accent: 'orange',
  },
  {
    title: 'Views that move with the user',
    symptom: 'Users add, remove and rename insights, so the ClickHouse views had to change with them.',
    cause: 'Fixed views would lose access to analysis results generated earlier.',
    fix: 'Dynamic view updates that keep the older analytical data readable.',
    tags: ['ClickHouse', 'Schema'],
    accent: 'yellow',
  },
  {
    title: 'Dashboards slowed as data grew',
    symptom: 'Time-range queries behind dashboards were scanning more data than needed.',
    cause: 'Analytical data sat in common tables across workspaces and models.',
    fix: 'Reorganized storage by workspace and model, with time partitions and ordering keys.',
    tags: ['ClickHouse', 'Performance'],
    accent: 'pink',
  },
];

export const expertise: { number: string; title: string; description: string; tools: string[]; accent: Accent }[] = [
  {
    number: '01',
    title: 'Backend & APIs',
    description: 'REST APIs, in-house JWT auth with refresh-token rotation, OAuth, and role-based access across organizations.',
    tools: ['Node.js', 'TypeScript', 'Express', 'JWT', 'Google OAuth', 'Jest'],
    accent: 'violet',
  },
  {
    number: '02',
    title: 'Data & analytics',
    description: 'Transactional schemas in raw SQL, and analytical schemas built around partitions, ordering keys and views.',
    tools: ['PostgreSQL', 'ClickHouse', 'Redis', 'Migrations'],
    accent: 'teal',
  },
  {
    number: '03',
    title: 'Async & cloud',
    description: 'Queue-based pipelines with retries, dead-letter queues, scheduled syncs and idempotent writes.',
    tools: ['Lambda', 'SQS', 'Step Functions', 'EventBridge', 'S3', 'EC2', 'Docker'],
    accent: 'orange',
  },
  {
    number: '04',
    title: 'AI systems',
    description: 'Multi-provider LLM pipelines with structured output, evaluation, token and cost tracking, context management and MCP.',
    tools: ['Vercel AI SDK', 'OpenAI', 'Anthropic', 'OpenRouter', 'MCP'],
    accent: 'pink',
  },
];

export const journey = {
  company: 'Avesta Technology',
  intro:
    'One company, three roles. I was the first backend developer on MetricSense, built most of its backend, and now work on the AI side of the products.',
  // TODO: the Notion page does not say which work happened in which role.
  // Add a one-line note per role if you want more detail here.
  roles: [
    {
      title: 'AI Product Engineer',
      dates: 'Sep 2025 – Present',
      note: 'Current role. AI features across MetricSense and Efficia.',
      current: true,
    },
    {
      title: 'Backend Engineer',
      dates: 'Apr 2025 – Sep 2025',
      note: 'Full-time backend engineering on MetricSense.',
      current: false,
    },
    {
      title: 'Intern',
      dates: 'Jul 2024 – Apr 2025',
      note: 'Joined Avesta Technology.',
      current: false,
    },
  ],
};

export const now = {
  label: 'Now',
  text: 'Learning RAG by building Ekam, and writing its document-processing pipeline next.',
};

export const contact = {
  kicker: 'Contact',
  title: 'Have a backend',
  accent: 'worth building?',
  body: 'I am open to backend and AI backend roles. The fastest way to reach me is email.',
  /** Shown while profile.email is empty. */
  bodyNoEmail: 'I am open to backend and AI backend roles. Find my code and contact details on GitHub.',
};

/** Fitzgerald-style About section. */
export const about = {
  paragraphs: [
    'I am an AI Product Engineer at Avesta Technology, with 2+ years of experience including my internship. I was the first backend developer on MetricSense and built most of its backend: APIs, in-house auth, integrations, background pipelines on AWS, and analytics on ClickHouse.',
    'Now I work on the AI side of the products: LLM analysis with schema-checked output, a model and prompt evaluation feature, an MCP server for Claude Code, and context and memory management for AI workflows. Outside work, I am learning RAG by building Ekam from scratch.',
  ],
  // Matches the "Technical Skills" section of the résumé: same groups, order and names.
  skillGroups: [
    {
      label: 'Languages & Backend',
      items: ['TypeScript', 'JavaScript', 'SQL', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'OAuth 2.0', 'RBAC'],
    },
    {
      label: 'AI & LLM',
      items: ['Vercel AI SDK', 'OpenAI', 'Anthropic', 'OpenRouter', 'Structured Output', 'LLM Evaluation', 'Context & Memory Management', 'MCP'],
    },
    { label: 'Databases', items: ['PostgreSQL', 'ClickHouse', 'Redis'] },
    {
      label: 'Cloud & Infrastructure',
      items: ['AWS Lambda', 'SQS', 'Step Functions', 'EC2', 'S3', 'EventBridge', 'Docker'],
    },
    { label: 'Tools & Testing', items: ['Git', 'Jest (Unit and E2E)'] },
  ],
};

/**
 * Fitzgerald-style experience. The Notion notes do not say which work happened
 * in which role, so the bullets cover the whole time at the company.
 */
export const experience = {
  company: 'Avesta Technology',
  roles: journey.roles,
  bullets: [
    'Built the MetricSense backend from scratch as its first backend developer, in Node.js, TypeScript and Express.',
    'Built login and permissions in-house: JWT with refresh-token rotation, Google OAuth, and role-based access per organization.',
    'Built the Google Play Store sync, CSV imports and the Ingest API, with background processing on SQS, Lambda and Step Functions.',
    'Designed the PostgreSQL and ClickHouse schemas, and fixed duplicate records and slow dashboard queries.',
    'Built LLM analysis with user-defined prompts and multi-provider keys, an evaluation feature, and an MCP server.',
    'On Efficia, helped migrate the AI layer from LangChain to the Vercel AI SDK, then worked on context and memory management.',
  ],
};

export const footer = {
  brandLead: profile.firstName,
  brandTail: 'Systems',
  tagline: ['Backends that hold up.', 'AI that ships.'],
};
