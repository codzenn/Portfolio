import type { LucideIcon } from 'lucide-react';
import {
    BadgeCheck,
    BadgeDollarSign,
    BrainCircuit,
    CheckCheck,
    Cloud,
    Code2,
    Cpu,
    Database,
    Github,
    Globe,
    ImagePlus,
    Layers3,
    Linkedin,
    Search,
    ShieldCheck,
    Sparkles,
    Video,
    WandSparkles,
} from 'lucide-react';

export type SocialLink = {
    label: string;
    href: string;
    icon: LucideIcon;
};

export type Metric = {
    value: string;
    label: string;
};

export type TechBadge = {
    label: string;
    icon: LucideIcon;
};

export type ProjectFeature = {
    title: string;
    description: string;
    icon: LucideIcon;
};

export type EngineeringHighlight = {
    title: string;
    description: string;
    icon: LucideIcon;
};

export type SupportingProject = {
    title: string;
    subtitle: string;
    description: string;
    githubUrl: string;
    liveDemoUrl: string;
    stack: string[];
    workflow: string[];
    highlights: string[];
};

export type BlogPost = {
    title: string;
    publishedAt: string;
    readTime: string;
    href: string;
};

export type SkillCategory = {
    title: string;
    items: string[];
};

export type ExperienceItem = {
    role: string;
    company: string;
    duration: string;
    achievements: string[];
};

export const siteConfig = {
    name: 'Peeyush Kumar',
    role: 'Full Stack & AI Engineer',
    website: 'https://peeyushkumar.pro/',
    phone: '+91 8882110059',
    headline:
        'Full Stack & AI Engineer with 3+ years building enterprise platforms and AI-powered applications.',
    description:
        'Peeyush Kumar builds enterprise applications, retrieval systems, and visual AI workflows with Java, Spring Boot, Python, FastAPI, Next.js, and PostgreSQL. Explore CourseLens, Agent Builder, and AutoDev.',
    availability: 'Open to full-stack and AI engineering roles',
    email: 'peeyush.buisness45@gmail.com',
    location: 'India',
    githubProfile: 'https://github.com/codzenn',
    linkedinProfile: 'https://linkedin.com/in/kpeeyush',
} as const;

export const navigationLinks = [
    { label: 'About', href: '/#about' },
    { label: 'Project', href: '/#project' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Writing', href: '/#writing' },
    { label: 'Contact', href: '/#contact' },
];

export const socialLinks: SocialLink[] = [
    { label: 'GitHub', href: siteConfig.githubProfile, icon: Github },
    { label: 'LinkedIn', href: siteConfig.linkedinProfile, icon: Linkedin },
];

export const aboutBlurb =
    'I build modern full-stack products that combine strong frontend execution, scalable backend services, and reliable production delivery. My experience spans React.js, Next.js, TypeScript, Node.js, Spring Boot, PostgreSQL, cloud infrastructure, secure authentication flows, and AI-assisted workflows, with a focus on turning complex requirements into clean, usable product experiences.';

export const aboutMetrics: Metric[] = [
    { value: '3+', label: 'Years of full-stack experience' },
    { value: '30%+', label: 'Manual support effort reduced' },
    { value: 'Modern', label: 'Product engineering mindset' },
];

export const techBadges: TechBadge[] = [
    { label: 'React.js', icon: Sparkles },
    { label: 'Next.js', icon: Globe },
    { label: 'TypeScript', icon: Code2 },
    { label: 'Node.js', icon: Cpu },
    { label: 'PostgreSQL', icon: Database },
    { label: 'Prisma', icon: Layers3 },
    { label: 'Java', icon: Code2 },
    { label: 'Spring Boot', icon: Cpu },
    { label: 'AWS', icon: Cloud },
    { label: 'OAuth / JWT', icon: ShieldCheck },
    { label: 'Gemini AI', icon: BrainCircuit },
    { label: 'Razorpay', icon: BadgeDollarSign },
];

export const featuredProject = {
    title: 'SnapOrbitAI',
    subtitle: 'AI Media SaaS Platform',
    tagline:
        'A production-style creator workspace that unifies AI metadata, transformation pipelines, semantic search, and billing into one authenticated product.',
    intro: 'SnapOrbitAI is a full-stack AI media SaaS platform for creators, marketers, and teams. It centralizes image and video workflows — generating AI metadata, transforming media, searching assets semantically, and managing subscription-based access — into one production-ready authenticated workspace.',
    liveDemoUrl: 'https://snaporbit.in',
    githubUrl: 'https://github.com/codzenn/SnapOrbitAI',
    githubLabel: 'SnapOrbitAI',
    stack: [
        'Next.js',
        'TypeScript',
        'Prisma',
        'PostgreSQL',
        'Clerk',
        'Cloudinary',
        'Gemini AI',
        'Razorpay',
        'Vitest',
    ],
    features: [
        {
            title: 'AI Captions & Hashtags',
            description:
                'Gemini vision generates platform-specific captions for Instagram, LinkedIn, and X plus tailored hashtag groups for publishing workflows.',
            icon: Sparkles,
        },
        {
            title: 'AI Quality Audit',
            description:
                'Evaluates composition, brightness, and blur to create a stored quality score that helps teams triage weak creative faster.',
            icon: BadgeCheck,
        },
        {
            title: 'Background Removal & Generative Fill',
            description:
                'Cloudinary-powered cleanup and image expansion workflows make production editing repeatable without leaving the platform.',
            icon: WandSparkles,
        },
        {
            title: 'Semantic Search',
            description:
                'Natural-language asset discovery uses embeddings and cosine similarity with a text-match fallback for resilient retrieval.',
            icon: Search,
        },
        {
            title: 'Batch Processing',
            description:
                'Runs repeatable workflows in bulk, exports ZIP bundles, and enforces plan-based limits across heavier operations.',
            icon: Layers3,
        },
        {
            title: 'Video Studio',
            description:
                'AI video analysis produces timestamped scene breakdowns, mood and topic detection, and video-aware captions for repurposing.',
            icon: Video,
        },
        {
            title: 'Video Transformation',
            description:
                'Compression and landscape-to-portrait conversion pipelines rely on Cloudinary to prepare media for vertical channels.',
            icon: ImagePlus,
        },
        {
            title: 'Subscription Billing',
            description:
                'Free, Pro, and Business plans run through Razorpay with signature verification and webhook-driven status sync.',
            icon: BadgeDollarSign,
        },
    ] satisfies ProjectFeature[],
    architectureFlow: [
        'Next.js UI',
        'Clerk Auth',
        'API Route Handlers',
        'Prisma / PostgreSQL',
        'Cloudinary',
        'Gemini AI',
        'Razorpay',
    ],
    engineeringHighlights: [
        {
            title: 'Server-side plan enforcement',
            description:
                'Critical limits are enforced in backend logic instead of being hidden only at the UI layer.',
            icon: ShieldCheck,
        },
        {
            title: 'Secure billing verification',
            description:
                'Webhook signature validation protects subscription state transitions and billing integrity.',
            icon: CheckCheck,
        },
        {
            title: 'Cost-aware AI caching',
            description:
                'Cached AI outputs reduce latency and spend, while paid users retain force-refresh controls.',
            icon: BrainCircuit,
        },
        {
            title: 'Vitest-backed reliability',
            description:
                'Coverage targets auth paths, feature limits, and billing verification behavior.',
            icon: BadgeCheck,
        },
    ] satisfies EngineeringHighlight[],
};

export const autoDevProject: SupportingProject = {
    title: 'AutoDev',
    subtitle: 'Repository-Scoped Developer Platform',
    description:
        'A repository-scoped RAG workspace that lets developers ask grounded technical questions about their own GitHub codebases and review streamed answers with file-level citations.',
    githubUrl: 'https://github.com/codzenn/AutoDev',
    liveDemoUrl: 'https://frontend-production-2604.up.railway.app',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Spring Boot 4', 'Java 21', 'PostgreSQL', 'pgvector', 'OpenAI', 'Spring AI', 'Docker'],
    workflow: ['GitHub OAuth', 'Repository sync', 'Async indexing', 'Vector retrieval', 'Cited answers'],
    highlights: [
        'GitHub OAuth2, HTTP-only sessions, encrypted token storage, and ownership checks keep queries scoped to the selected repository.',
        'A background worker filters paths, chunks source files, and indexes OpenAI embeddings for HNSW cosine search. Production testing covered 24 files and 40 chunks, including indexing progress and failure states.',
        'Spring MVC streams OpenAI responses over SSE while persistent chat sessions retain citation metadata.',
    ],
};

export const portfolioProjects = [
    {
        title: 'CourseLens', subtitle: 'Course-Aware RAG Platform',
        description: 'Ask a question about a course and jump to the lesson and timestamp that support the answer. CourseLens searches uploaded SRT and VTT transcripts rather than relying on the model to remember the material.',
        githubUrl: 'https://github.com/codzenn/CourseLens', liveDemoUrl: 'https://courselens.tech/',
        image: '/course-landing.webp', alt: 'CourseLens landing page showing a sample answer with a lesson citation at 12:08',
        stack: ['Python', 'FastAPI', 'Next.js 16', 'React 19', 'PostgreSQL', 'pgvector', 'Qwen3 Embeddings', 'OpenAI'],
        workflow: ['Import captions', 'Index timestamped passages', 'Retrieve and rerank', 'Verify citations'],
        highlights: [
            'Dense and full-text search combine through reciprocal rank fusion (RRF). Query correction and a cross-encoder reranker help find the relevant passage.',
            'Structured OpenAI responses cite verified lessons and timestamps. The system abstains when the evidence does not support an answer.',
            'Durable ingestion workers run alongside OIDC owner-scoped access and PostgreSQL rate limiting. Docker Compose, Alembic migrations, GitHub Actions, and automated tests support delivery.',
        ],
    },
    {
        title: 'Agent Builder', subtitle: 'Visual AI Workflow Platform',
        description: 'Connect tools on a canvas, save the workflow, and try it in a test conversation. A streamed response shows how the agent handles a request.',
        githubUrl: 'https://github.com/codzenn/agent-builder', liveDemoUrl: 'https://agent-builder-codzenn.vercel.app/',
        image: '/agent-landing.webp', alt: 'Agent Builder landing page showing a three-step travel planner alongside its test chat',
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Zustand', 'TanStack Query', '@xyflow/react', 'LangGraph', 'OpenAI', 'PostgreSQL'],
        workflow: ['Design a graph', 'Configure tools', 'Validate and save', 'Test in chat'],
        highlights: [
            'React Flow and Zustand power the node editor. LangGraph orchestrates bounded runs with OpenAI tool calling, SSE, and conversation memory.',
            'Workflows can call GitHub, Tavily, weather, webpage, calculator, and custom HTTP tools.',
            'Better Auth handles GitHub OAuth. Protected routes, graph validation, and execution limits guard runs; Drizzle ORM stores user-owned workflows in PostgreSQL.',
        ],
    },
    {...autoDevProject, image: '/autodev-landing.webp', alt: 'AutoDev landing page introducing repository chat, GitHub sync, and intelligent retrieval'},
    {...featuredProject, image: '/project-preview.png', alt: 'SnapOrbitAI media workspace preview', description: featuredProject.tagline,
        workflow: featuredProject.architectureFlow,
        highlights: [...featuredProject.features, ...featuredProject.engineeringHighlights].map(item => `${item.title}: ${item.description}`)},
];

export const blogPosts: BlogPost[] = [
    {
        title: "Understanding the Thundering Herd Problem: Flipkart's Big Billion Days Sale",
        publishedAt: 'Oct 12, 2026',
        readTime: '15 min read',
        href: 'https://theengineeringlab.hashnode.dev/thundering-herd-problem-cache-stampede',
    },
    {
        title: 'Working and Architecture of GPT',
        publishedAt: 'Sep 29, 2026',
        readTime: '3 min read',
        href: 'https://theengineeringlab.hashnode.dev/working-and-architecture-of-gpt',
    },
    {
        title: 'Machine Learning Engineer vs Applied AI Engineer: The Smart Robot Analogy',
        publishedAt: 'Sep 29, 2026',
        readTime: '2 min read',
        href: 'https://theengineeringlab.hashnode.dev/machine-learning-engineer-vs-applied-ai-engineer-the-smart-robot-analogy',
    },
];

export const skillCategories: SkillCategory[] = [
    { title: 'Languages', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'PL/SQL'] },
    {
        title: 'Frontend',
        items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
        title: 'Backend',
        items: ['FastAPI', 'Spring Boot', 'Node.js', 'REST APIs', 'SSE'],
    },
    {
        title: 'AI & LLM Integration',
        items: [
            'RAG', 'LangGraph', 'LangChain', 'OpenAI', 'Qwen3 Embeddings', 'pgvector', 'Hybrid search', 'Reranking', 'Tool calling',
            'Spring AI',
            'AWS Bedrock',
            'Gemini AI',
            'MCP Server',
            'AI Chatbot',
            'Tool Execution',
        ],
    },
    {
        title: 'Databases & security',
        items: ['PostgreSQL', 'Oracle', 'SQLAlchemy', 'Drizzle ORM', 'OIDC', 'OAuth2', 'JWT', 'SAML SSO', 'RBAC', 'Better Auth'],
    },
    { title: 'Cloud & quality', items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Git', 'Pytest', 'Vitest', 'Playwright', 'Ruff', 'AWS', 'Razorpay'] },
];

export const experienceItems: ExperienceItem[] = [
    {
        role: 'Java Developer',
        company: 'ASPIREGDC INDIA PRIVATE LIMITED',
        duration: 'Feb 2023 - May 2026',
        achievements: [
            'Built and supported Spring Boot REST services and React interfaces for a multi-tenant automotive OEM platform covering vehicle tracking, rates, invoices, dashboards, EDI, and reporting.',
            'Optimized Oracle SQL/PLSQL, views, and data-access logic for high-volume EDI, vehicle lifecycle tracking, invoice audits, rate calculations, and analytics.',
            'Implemented OAuth2, JWT, SAML SSO, role-based access, CSRF state/nonce validation, and centralized exception handling.',
            'Built a Java 17 chatbot and MCP server using Spring AI, AWS Bedrock, guarded Oracle tools, and REST integrations. This reduced manual support effort by 30%+.',
        ],
    },
];

export const footerLinks = [
    { label: 'About', href: '/#about' },
    { label: 'Project', href: '/#project' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Writing', href: '/#writing' },
    { label: 'Contact', href: '/#contact' },
];
