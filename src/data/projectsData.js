import industrialArchitecture from '../assets/industrial-architecture.png';
import industrialHome from '../assets/projects/industrial-home.png';
import industrialAnswer from '../assets/projects/industrial-answer.png';

export const featuredProjects = [
  {
    id: 'dataforge',
    name: 'DataForge',
    category: 'Agentic AI & Data Engineering',
    event: 'CodeStorm 2K26 National Hackathon',
    ownership: 'Hackathon Project',
    intro:
      'DataForge is an AI-assisted dataset cleaning platform built to make data transformation transparent, controlled and reproducible. AI proposes cleaning operations, users approve changes after reviewing risk previews, and deterministic code executes every transformation.',
    overview:
      'Replaces opaque, error-prone scripts and uncontrolled LLM edits with human-approved, allowlisted Python transformations backed by dataset versioning and rollback.',
    features: [
      'Automated dataset profiling with confidence-scored AI cleaning plans.',
      'Human-in-the-loop approval with dry-run information-loss previews.',
      'Allowlisted deterministic execution, pre-commit validation and Parquet rollback.',
    ],
    workflow: [
      'Dataset Upload',
      'Data Profiling',
      'AI Cleaning Plan',
      'Human Approval',
      'Deterministic Execution',
      'Validation',
      'Versioning & Rollback',
    ],
    stack: ['Python', 'FastAPI', 'Pandas', 'Parquet', 'Groq API', 'React'],
    githubUrl: 'https://github.com/pvsatvika/Data_Forge',
    liveDemoUrl: 'https://data-forge-phi-six.vercel.app/',
    caseStudy: {
      problem:
        'Traditional data-cleaning scripts are time-consuming and hard to audit, while unguarded AI transformations risk silent data corruption or unintended information loss.',
      solution:
        'Separates AI planning from execution using an "LLM Decides — Code Executes" architecture: Groq infers structured JSON declarations from dataset profiles, while only pre-compiled Python operations run after user confirmation.',
      additionalFeatures: [
        'In-memory dry-run simulation and cell-level diff preview with a weighted Information Loss Index.',
        'Eight-check pre-commit validation suite covering schema preservation, types, nulls, uniqueness and format rules.',
        'Immutable Parquet version history verified via SHA-256 dataset integrity tracking.',
      ],
      additionalStack: ['DuckDB', 'PyArrow', 'SQLite', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Supabase'],
      media: [],
    },
  },
  {
    id: 'repotrace',
    name: 'RepoTrace',
    category: 'Developer Intelligence & Knowledge Graphs',
    event: null,
    ownership: 'Original Project',
    intro:
      'RepoTrace is a repository intelligence platform that helps developers understand what a codebase does and why technical decisions were made. It links source code, documentation, commits, issues and pull requests inside a Neo4j knowledge graph for evidence-grounded Q&A.',
    overview:
      'Connects scattered GitHub repository history into a queryable Neo4j graph so natural-language questions return answers backed by concrete repository provenance.',
    features: [
      'Automated ingestion of source files, documentation, commits, PRs and issues.',
      'Neo4j knowledge graph mapping code structure to development history.',
      'Evidence-grounded answers via Sarvam AI with explicit insufficient-evidence handling.',
    ],
    workflow: [
      'GitHub Repository',
      'Data Ingestion',
      'Neo4j Knowledge Graph',
      'User Query',
      'Evidence Retrieval',
      'Grounded AI Response',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'Neo4j', 'GitHub API', 'Sarvam AI'],
    githubUrl: 'https://github.com/pvsatvika/RepoTrace',
    liveDemoUrl: null,
    caseStudy: {
      problem:
        'Understanding an unfamiliar repository requires jumping separately across source files, docs, commit logs, issues and pull requests to piece together architectural intent.',
      solution:
        'Separates graph retrieval from LLM synthesis: Neo4j and GitHub API queries gather relevant code and historical artifacts first, then Sarvam AI synthesizes question-aware explanations.',
      additionalFeatures: [
        'Intent-aware answering that distinguishes architectural questions from historical evolution queries.',
        'Direct provenance links tying claims back to specific commits, PRs, issues and documentation.',
        'Explicitly discloses insufficient evidence rather than fabricating undocumented design rationale.',
      ],
      additionalStack: ['Vite', 'JavaScript', 'Tailwind CSS', 'Octokit REST'],
      media: [],
    },
  },
  {
    id: 'industrial-knowledge-brain',
    name: 'Industrial Knowledge Brain',
    category: 'RAG & Document Intelligence',
    event: 'Round 2 Qualification · ET AI Hackathon 2.0',
    ownership: 'Team Project (with Rentala Sruthi)',
    intro:
      'Industrial Knowledge Brain is an AI document intelligence application that lets users ask natural-language questions over uploaded industrial PDFs. It extracts and chunks technical manuals, retrieves relevant passages and generates context-grounded answers via Gemini.',
    overview:
      'Eliminates manual searching across dense SOPs and equipment manuals through chunked text retrieval, Gemini-powered synthesis and source passage display.',
    features: [
      'PDF text extraction, cleaning and overlapping document chunking via PyPDF.',
      'Relevant context retrieval paired with Google Gemini API question answering.',
      'Interactive Streamlit interface displaying answers alongside source references.',
    ],
    workflow: [
      'PDF Upload',
      'Text Extraction',
      'Chunking',
      'Relevant Context Retrieval',
      'Gemini API',
      'Answer',
    ],
    stack: ['Python', 'Streamlit', 'PyPDF', 'Google Gemini API', 'Retrieval Q&A'],
    githubUrl: 'https://github.com/pvsatvika/Industrial-Intelligence',
    liveDemoUrl: null,
    caseStudy: {
      problem:
        'Locating operational procedures and compliance specifications across lengthy industrial manuals, SOPs and inspection PDFs is slow and error-prone.',
      solution:
        'Parses uploaded PDFs into cleaned overlapping chunks, retrieves the most relevant passages for each query and constrains Gemini to answer from document context.',
      additionalFeatures: [
        'Live sidebar telemetry tracking uploaded PDF count and indexed knowledge chunks.',
        'Expandable source references allowing engineers to verify answers directly against manual excerpts.',
        'Developed collaboratively with Rentala Sruthi, advancing to Round 2 of ET AI Hackathon 2.0.',
      ],
      additionalStack: ['python-dotenv'],
      media: [
        {
          src: industrialArchitecture,
          alt: 'Industrial Knowledge Brain system architecture pipeline from PDF upload through PyPDF extraction, chunking, retrieval, and Gemini response generation',
          caption: 'System Architecture Diagram',
        },
        {
          src: industrialHome,
          alt: 'Industrial Knowledge Brain Streamlit landing interface showing supported industrial document types and PDF upload panel',
          caption: 'Application Home Interface',
        },
        {
          src: industrialAnswer,
          alt: 'Industrial Knowledge Brain displaying retrieved summary answer and source references for an uploaded PDF',
          caption: 'Document Q&A & Source References',
        },
      ],
    },
  },
];

export const moreProjects = [
  {
    id: 'signalpost',
    title: 'Signalpost',
    type: 'Individual Project',
    event: null,
    description:
      'Deterministic registry intelligence pipeline verifying Norwegian company records via official APIs with MOD11 validation, SQLite fact lineage, privacy stripping and request-budget tracking.',
    stack: ['Python', 'SQLite', 'REST APIs', 'Pytest'],
    githubUrl: 'https://github.com/pvsatvika/signalpost',
    liveDemoUrl: null,
  },
  {
    id: 'socialpulse-ai',
    title: 'SocialPulse AI',
    event: 'HackWithHyderabad 3.0 · Team Project',
    description:
      'Collaborative YouTube channel intelligence dashboard combining engagement analytics, persistent cross-session channel memory via Hindsight and Gemini-assisted audience insights.',
    stack: ['React', 'TypeScript', 'FastAPI', 'Gemini', 'Hindsight'],
    githubUrl: 'https://github.com/sruthi-r-22/SocialPulse-AI',
    liveDemoUrl: null,
  },
  {
    id: 'ashaassist',
    title: 'AshaAssist',
    type: 'Starter-Template Adaptation',
    event: 'Murf AI Voice Agents',
    description:
      'Multilingual rural healthcare voice-agent prototype adapted from the Murf LiveKit starter with SQLite memory, PHC lookup and consent guardrails. Not clinically validated.',
    stack: ['Python', 'LiveKit', 'Murf Falcon', 'Deepgram', 'SQLite'],
    githubUrl: 'https://github.com/pvsatvika/murf-livekit-starter',
    liveDemoUrl: null,
  },
  {
    id: 'eventora-ai',
    title: 'Eventora AI',
    type: 'Individual Project',
    event: 'Hack2Skill PromptWars',
    description:
      'AI-assisted event planning platform helping hosts organize budgets, timelines, tasks and vendor checklists with structured Gemini planning and FastAPI validation.',
    stack: ['React', 'Tailwind CSS', 'FastAPI', 'Gemini'],
    githubUrl: 'https://github.com/pvsatvika/Eventora-AI',
    liveDemoUrl: 'https://eventora-ai-ten.vercel.app',
  },
  {
    id: 'experia',
    title: 'EXPERIA — Sell Experiences, Not Products',
    type: 'Hackathon Project',
    event: 'Web2Cart',
    description:
      'Full-stack experience marketplace supporting curated catalogue browsing, cart management, checkout workflows and persistent order tracking.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB Atlas'],
    githubUrl: 'https://github.com/pvsatvika/EXPERIA-Sell-Experiences.-Not-Products.',
    liveDemoUrl: null,
  },
  {
    id: 'bugtrace',
    title: 'BugTrace',
    type: 'Hackathon Project',
    event: 'iQOO Hackathon',
    description:
      'Android diagnostics and telemetry pipeline capturing battery, network, orientation and CPU signals to generate structured developer reproduction reports.',
    stack: ['Kotlin', 'Android', 'Python', 'FastAPI', 'SQLite'],
    githubUrl: 'https://github.com/pvsatvika/BugTrace',
    liveDemoUrl: null,
  },
  {
    id: 'pyrosentinel-gis',
    title: 'PyroSentinel GIS',
    type: 'UI Prototype',
    event: 'SIH Exploration',
    description:
      'Geospatial monitoring prototype visualizing industrial fire hazard markers and incident telemetry over interactive Hyderabad map layers.',
    stack: ['HTML', 'Tailwind CSS', 'Leaflet.js', 'JavaScript'],
    githubUrl: 'https://github.com/pvsatvika/pyrosentinel-gis',
    liveDemoUrl: null,
  },
  {
    id: 'stadium-genie',
    title: 'StadiumGenie',
    type: 'Full-Stack Prototype',
    event: null,
    description:
      'Smart stadium operations and crowd intelligence prototype pairing a fan assistant interface with a staff operations dashboard and in-memory RAG retrieval.',
    stack: ['React', 'Node.js', 'Express.js', 'Gemini API'],
    githubUrl: 'https://github.com/pvsatvika/stadium-genie',
    liveDemoUrl: null,
  },
  {
    id: 'inventory-dbms',
    title: 'Inventory Management System',
    type: 'Team Academic Project',
    event: 'DBMS Case Study',
    description:
      'Nine-member relational database case study designing 13 interconnected MySQL tables and 20 analytical queries across suppliers, stock, orders and sales.',
    stack: ['MySQL 8.0', 'SQL', 'Database Design'],
    githubUrl: 'https://github.com/pvsatvika/Inventory_Management_System_CaseStudy',
    liveDemoUrl: null,
  },
  {
    id: 'tourism-guide',
    title: 'Tourism Guide Web Application',
    type: 'Team Project',
    event: null,
    description:
      'Collaborative travel guide web application providing destination listings, curated attraction overviews and a regional trip budget estimator.',
    stack: ['Python', 'Flask', 'HTML/CSS', 'JavaScript'],
    githubUrl: 'https://github.com/sruthi-r-22/Tourism_Guide',
    liveDemoUrl: null,
  },
];
