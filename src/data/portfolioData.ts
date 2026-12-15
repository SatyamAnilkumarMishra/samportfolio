export interface CaseStudy {
  problem: string;
  requirements: string[];
  architectureOverview: string;
  engineeringDecisions: { title: string; decision: string; impact: string }[];
  implementationDetails: string;
  codeSnippet?: { language: string; filename: string; code: string };
  challenges: string[];
  results: { metric: string; value: string; context: string }[];
  lessonsLearned: string[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: 'backend' | 'aiml';
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  caseStudy: CaseStudy;
}

export interface TechDomain {
  category: string;
  code: string;
  description: string;
  items: string[];
}

export interface TimelineItem {
  year: string;
  role: string;
  area: string;
  description: string;
  keyDeliverables: string[];
  techUsed: string[];
}

export interface Article {
  id: string;
  number: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string;
}

export const PORTFOLIO_DATA = {
  engineer: {
    name: 'Satyam Mishra',
    title: 'Software Engineer',
    headline: 'I BUILD INTELLIGENT SYSTEMS.',
    subheadline: 'Software engineer focused on AI systems, backend infrastructure, LLM applications, and developer tooling.',
    status: 'OPEN_TO_OPPORTUNITIES',
    location: 'Remote / Global',
    availability: 'AVAILABLE',
    version: '2.4.0',
    terminalSnapshot: {
      role: 'Software Engineer',
      focus: ['AI Systems', 'Backend', 'LLM Infrastructure', 'System Design'],
      languages: ['Python', 'Java', 'C++', 'SQL'],
      currentlyBuilding: 'LLM Evaluation Infrastructure',
      status: 'Open to Opportunities'
    },
    socialLinks: {
      github: 'https://github.com/SatyamAnilkumarMishra',
      linkedin: 'https://linkedin.com/in/satyam-mishra-56b636287',
      email: 'satyamsam2612@gmail.com',
      resume: '/resume.pdf'
    }
  },

  projects: [
    {
      id: 'career-advisor-backend',
      number: '01',
      title: 'Career Advisor: RAG Career Platform',
      tagline: 'FastAPI RAG backend with Firebase auth, per-user Firestore isolation & MCP server',
      category: 'backend',
      description: 'Built a RAG career assistant with resume parsing, skill-gap scoring, roadmaps and job search, secured with Firebase auth and per-user Firestore data. Exposed the tools through an MCP server and added a Groq/Gemini provider layer with retries and 115 pytest tests.',
      technologies: ['Python', 'FastAPI', 'ChromaDB', 'LangChain', 'React', 'TypeScript', 'Firebase', 'MCP'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/career-advisor',
      caseStudy: {
        problem: 'Career assistants often lack strict per-user data isolation, reliable multi-provider LLM fallbacks, and standardized tool interfaces for external agent clients.',
        requirements: [
          'Firebase authentication with strict per-user Firestore data isolation',
          'Groq and Gemini LLM provider layer with automatic retry and fallback handling',
          'MCP server exposing resume parsing, skill-gap scoring, and job search tools',
          'Comprehensive automated test coverage across API routes and services'
        ],
        architectureOverview: 'React/TypeScript Client -> FastAPI Gateway (Firebase Auth) -> Per-User Firestore + ChromaDB Vector Store -> Groq/Gemini Provider Layer -> MCP Tool Server.',
        engineeringDecisions: [
          {
            title: 'Per-User Firestore & Vector Isolation',
            decision: 'Scoped all Firestore documents and ChromaDB queries by authenticated Firebase UID.',
            impact: 'Prevented cross-user data leakage across resume uploads and career roadmaps.'
          },
          {
            title: 'Multi-Provider LLM Layer with Retries',
            decision: 'Abstracted Groq and Gemini behind a unified provider interface with retry policies.',
            impact: 'Improved resilience against transient provider rate limits and timeouts.'
          }
        ],
        implementationDetails: 'Built with FastAPI, Firebase Auth/Firestore, ChromaDB, and LangChain, exposing core tools through an MCP server and verified with 115 pytest tests.',
        challenges: [
          'Coordinating consistent state between Firestore user profiles and ChromaDB document embeddings.',
          'Ensuring deterministic tool schemas across both REST endpoints and MCP tool calls.'
        ],
        results: [
          { metric: 'Test Suite', value: '115 pytest', context: 'Automated unit and integration coverage' },
          { metric: 'Auth & Isolation', value: 'Per-User', context: 'Firebase Auth + Firestore scoping' },
          { metric: 'LLM Providers', value: 'Groq + Gemini', context: 'Unified layer with retry handling' }
        ],
        lessonsLearned: [
          'Isolating tenant data at both the relational/document and vector layers is essential from day one.',
          'Exposing backend capabilities via MCP makes existing FastAPI services immediately agent-ready.'
        ]
      }
    },
    {
      id: 'stampede',
      number: '02',
      title: 'Stampede: High-Concurrency Ticketing Engine',
      tagline: 'Zero-oversell flash-sale ticketing backend with Redis Lua & transactional outbox',
      category: 'backend',
      description: 'Built a flash-sale ticketing backend that never oversells, using atomic Redis Lua holds, a waiting room and a transactional-outbox saga with idempotent consumers. Verified inventory invariants with 56 tests plus real Redis/Postgres integration tests.',
      technologies: ['Python', 'FastAPI', 'Redis (Lua)', 'PostgreSQL', 'Kafka', 'Docker', 'k6'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/stampede',
      caseStudy: {
        problem: 'Flash-sale ticketing systems face extreme concurrency spikes where naive read-then-write inventory checks cause race conditions, double bookings, and overselling.',
        requirements: [
          'Atomic seat/ticket holds that strictly enforce inventory invariants under burst load',
          'Waiting room flow to smooth traffic spikes before checkout',
          'Transactional-outbox saga with Kafka and idempotent consumers for reliable order completion',
          'Integration verification against real Redis and PostgreSQL instances plus k6 load testing'
        ],
        architectureOverview: 'Client -> Waiting Room -> FastAPI -> Atomic Redis Lua Hold -> PostgreSQL + Transactional Outbox -> Kafka -> Idempotent Saga Consumers.',
        engineeringDecisions: [
          {
            title: 'Atomic Redis Lua Inventory Holds',
            decision: 'Executed inventory check-and-decrement inside single-threaded Redis Lua scripts.',
            impact: 'Eliminated race conditions and guaranteed zero overselling under concurrent requests.'
          },
          {
            title: 'Transactional Outbox + Idempotent Consumers',
            decision: 'Persisted domain events in PostgreSQL alongside state changes and deduplicated Kafka consumers.',
            impact: 'Ensured eventual consistency between payment/order state and ticket inventory.'
          }
        ],
        implementationDetails: 'Engineered with FastAPI, Redis Lua scripts, PostgreSQL, Kafka, and Docker, load-tested with k6 and validated with 56 tests including real Redis/Postgres integration tests.',
        challenges: [
          'Handling expired holds cleanly without leaking reserved inventory.',
          'Maintaining strict idempotency across Kafka consumer retries.'
        ],
        results: [
          { metric: 'Oversell Rate', value: '0', context: 'Enforced via atomic Redis Lua scripts' },
          { metric: 'Test Suite', value: '56 tests', context: 'Plus real Redis/Postgres integration tests' },
          { metric: 'Consistency', value: 'Outbox Saga', context: 'Idempotent Kafka event consumers' }
        ],
        lessonsLearned: [
          'Moving inventory contention to atomic Redis Lua operations keeps PostgreSQL free for durable state.',
          'Testing against real Redis and Postgres containers catches concurrency bugs mocks miss.'
        ]
      }
    },
    {
      id: 'resilient-file-storage',
      number: '03',
      title: 'Resilient File Storage',
      tagline: 'Stateless resumable multipart upload service with S3 presigned chunks & DynamoDB state',
      category: 'backend',
      description: 'Built a resumable multipart upload service with direct-to-S3 presigned chunks and a DynamoDB state machine for idempotent, out-of-order, resumable uploads. Ran 3 stateless instances behind Nginx with verified cross-instance recovery, SHA-256 dedup and atomic quotas.',
      technologies: ['Node.js', 'TypeScript', 'S3', 'DynamoDB', 'Nginx', 'Docker'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/resilient-file-storage',
      caseStudy: {
        problem: 'Proxying large file uploads through application servers wastes bandwidth and breaks resumability when an instance restarts or chunks arrive out of order.',
        requirements: [
          'Direct-to-S3 presigned multipart chunk uploads bypassing the app server data plane',
          'DynamoDB state machine supporting idempotent, out-of-order, and resumable chunk tracking',
          'Horizontal scaling across stateless API instances behind Nginx with cross-instance recovery',
          'SHA-256 content deduplication and atomic per-user storage quotas'
        ],
        architectureOverview: 'Client -> Nginx Load Balancer -> 3 Stateless Node.js/TypeScript Instances -> DynamoDB State Machine & Quotas -> Direct-to-S3 Presigned Multipart Chunks.',
        engineeringDecisions: [
          {
            title: 'Direct-to-S3 Presigned Chunks',
            decision: 'Offloaded binary chunk transfers directly from clients to S3 using short-lived presigned URLs.',
            impact: 'Removed binary payload bottleneck from Node.js instances while keeping control-plane validation.'
          },
          {
            title: 'DynamoDB State Machine & Atomic Quotas',
            decision: 'Stored upload session state and part ETags in DynamoDB with conditional writes.',
            impact: 'Enabled any of the 3 stateless instances behind Nginx to resume or complete any upload.'
          }
        ],
        implementationDetails: 'Built in TypeScript on Node.js with S3, DynamoDB, Nginx, and Docker. Verified cross-instance recovery across 3 stateless replicas with SHA-256 deduplication.',
        challenges: [
          'Preventing race conditions when concurrent chunk completion requests update quota counters.',
          'Handling out-of-order part arrivals cleanly before S3 CompleteMultipartUpload.'
        ],
        results: [
          { metric: 'Stateless Replicas', value: '3 instances', context: 'Behind Nginx with cross-instance recovery' },
          { metric: 'Deduplication', value: 'SHA-256', context: 'Content-addressed storage checks' },
          { metric: 'Upload Semantics', value: 'Idempotent', context: 'Out-of-order & resumable via DynamoDB' }
        ],
        lessonsLearned: [
          'Separating the control plane from the S3 data plane dramatically simplifies horizontal scaling.',
          'Conditional DynamoDB updates are clean primitives for distributed state machines and quotas.'
        ]
      }
    },
    {
      id: 'lustre-cli',
      number: '04',
      title: 'lustre-cli: iSCSI and Lustre Automation',
      tagline: 'Python CLI for iSCSI/Lustre deployment, fio benchmarking & fault simulation',
      category: 'backend',
      description: 'Built a Python CLI automating iSCSI target/initiator setup, Lustre deploy, integrity validation, fio benchmarking and fault simulation. Added SSH orchestration, unit tests and CI; validated in a lab on Ubuntu 22.04 LTS across 10 test cases.',
      technologies: ['Python', 'Linux', 'iSCSI', 'Lustre', 'fio', 'paramiko', 'Vagrant'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/lustre-cli',
      caseStudy: {
        problem: 'Provisioning and benchmarking multi-node iSCSI and Lustre storage clusters manually across Linux hosts is error-prone and difficult to reproduce.',
        requirements: [
          'Automated iSCSI target and initiator configuration over SSH',
          'End-to-end Lustre filesystem deployment and data integrity validation',
          'Automated fio storage benchmarking and fault injection simulation',
          'Unit tests and CI pipeline validated against Ubuntu 22.04 LTS lab environments'
        ],
        architectureOverview: 'Python CLI -> Paramiko SSH Orchestrator -> Vagrant / Ubuntu 22.04 LTS Nodes -> iSCSI Target/Initiator -> Lustre Cluster -> fio Benchmarks & Fault Simulation.',
        engineeringDecisions: [
          {
            title: 'Paramiko SSH Orchestration',
            decision: 'Built a structured SSH command runner in Python with explicit exit-code and output handling.',
            impact: 'Allowed deterministic multi-node setup, benchmarking, and fault injection from one CLI.'
          },
          {
            title: 'Vagrant Lab Reproducibility',
            decision: 'Standardized test clusters on Ubuntu 22.04 LTS using Vagrant for repeatable validation.',
            impact: 'Enabled full end-to-end validation across 10 lab test cases alongside unit tests in CI.'
          }
        ],
        implementationDetails: 'Implemented in Python using paramiko, Linux iSCSI tools, Lustre utilities, fio, and Vagrant.',
        challenges: [
          'Handling partial failure states during remote iSCSI session teardown and fault simulation.',
          'Parsing structured fio benchmark metrics reliably across cluster runs.'
        ],
        results: [
          { metric: 'Lab Validation', value: '10 test cases', context: 'Verified on Ubuntu 22.04 LTS' },
          { metric: 'Automation', value: 'End-to-End', context: 'iSCSI setup, Lustre deploy & fio' },
          { metric: 'CI & Testing', value: 'Unit + CI', context: 'Automated checks on every change' }
        ],
        lessonsLearned: [
          'Infrastructure CLIs need idempotent remote commands and clear failure diagnostics.',
          'Automated fault simulation uncovers recovery assumptions that normal deploys never trigger.'
        ]
      }
    },
    {
      id: 'llm-eval-mcp',
      number: '01',
      title: 'LLM Eval Harness and MCP Server',
      tagline: 'Async LLM evaluation harness with 4 scorers & from-scratch JSON-RPC 2.0 MCP server',
      category: 'aiml',
      description: 'Built an async LLM evaluation harness with four scorers (exact, keyword, rubric, LLM-as-judge), concurrency control, rate-limit-aware retries, and crash-safe JSONL results. Implemented an MCP server from scratch (JSON-RPC 2.0 over stdio, no SDK) with a subprocess regression suite.',
      technologies: ['Python', 'asyncio', 'JSON-RPC 2.0', 'MCP', 'Pydantic', 'Gemini'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/mcp',
      caseStudy: {
        problem: 'Evaluating LLM outputs reliably requires combining deterministic checks with judge scoring under API rate limits, while standard MCP SDKs hide the underlying JSON-RPC 2.0 protocol.',
        requirements: [
          'Four evaluation scorers: exact match, keyword, rubric, and LLM-as-judge',
          'Asyncio concurrency control with rate-limit-aware retries and crash-safe JSONL persistence',
          'From-scratch MCP server implementing JSON-RPC 2.0 over stdio without an SDK',
          'Subprocess regression test suite validating end-to-end protocol behavior'
        ],
        architectureOverview: 'Eval Dataset -> Asyncio Runner (Semaphore + Rate-Limit Retries) -> 4 Scorers (Exact / Keyword / Rubric / LLM-as-Judge) -> Crash-Safe JSONL | JSON-RPC 2.0 stdio MCP Server.',
        engineeringDecisions: [
          {
            title: 'Zero-SDK JSON-RPC 2.0 MCP Server',
            decision: 'Implemented the MCP stdio message loop and Pydantic validation directly without an SDK.',
            impact: 'Provided full control over framing, error codes, and subprocess regression testing.'
          },
          {
            title: 'Crash-Safe Incremental JSONL Output',
            decision: 'Flushed each evaluated record incrementally to JSONL instead of buffering in memory.',
            impact: 'Preserved partial progress during long evaluation runs if interrupted.'
          }
        ],
        implementationDetails: 'Written in Python with asyncio, Pydantic, and Gemini integration, paired with a subprocess regression suite testing the stdio MCP server.',
        challenges: [
          'Handling stdio line framing and clean shutdown signals in subprocess tests.',
          'Calibrating rate-limit backoff so concurrent asyncio tasks do not thrash Gemini quotas.'
        ],
        results: [
          { metric: 'Scorers', value: '4 modes', context: 'Exact, keyword, rubric & LLM-as-judge' },
          { metric: 'MCP Protocol', value: 'No SDK', context: 'JSON-RPC 2.0 over stdio from scratch' },
          { metric: 'Persistence', value: 'Crash-Safe', context: 'Incremental JSONL result logging' }
        ],
        lessonsLearned: [
          'Building JSON-RPC 2.0 over stdio from scratch clarifies every edge case in MCP tooling.',
          'Incremental JSONL writes make async evaluation pipelines much safer to operate.'
        ]
      }
    },
    {
      id: 'career-advisor-aiml',
      number: '02',
      title: 'Career Advisor: RAG Career Platform',
      tagline: 'RAG career assistant with resume parsing, skill-gap scoring & MCP tools',
      category: 'aiml',
      description: 'Built a RAG career assistant with resume parsing, skill-gap scoring, roadmaps, and job search, secured with Firebase auth and per-user data isolation. Exposed tools via an MCP server and added a Groq/Gemini provider layer with retries; covered by 115 pytest tests.',
      technologies: ['Python', 'FastAPI', 'ChromaDB', 'LangChain', 'React', 'TypeScript', 'Firebase', 'MCP'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/career-advisor',
      caseStudy: {
        problem: 'Generic LLM career advice lacks grounding in the user’s actual resume, target role requirements, and structured skill-gap analysis.',
        requirements: [
          'Resume parsing and semantic indexing in ChromaDB per authenticated user',
          'Skill-gap scoring, personalized learning roadmaps, and job search workflows',
          'Groq and Gemini provider layer with automatic retry handling',
          'MCP tool exposure and full pytest test coverage'
        ],
        architectureOverview: 'Resume Upload -> Parser & Chunker -> ChromaDB Vector Store -> LangChain RAG Pipeline (Groq/Gemini) -> Skill-Gap Scorer & Roadmap Generator -> React UI / MCP Server.',
        engineeringDecisions: [
          {
            title: 'Structured Skill-Gap Scoring',
            decision: 'Combined retrieved resume context with explicit skill extraction before generating roadmaps.',
            impact: 'Produced actionable, grounded gap analyses rather than generic career advice.'
          },
          {
            title: 'Dual Groq/Gemini Provider Layer',
            decision: 'Built a retry-capable provider wrapper supporting both Groq and Gemini models.',
            impact: 'Kept response generation reliable across model availability and quota limits.'
          }
        ],
        implementationDetails: 'Built with Python, FastAPI, ChromaDB, LangChain, React, TypeScript, Firebase, and MCP, verified by 115 pytest tests.',
        challenges: [
          'Extracting clean structured skills from inconsistent PDF resume layouts.',
          'Keeping retrieval scoped strictly to each user’s indexed resume documents.'
        ],
        results: [
          { metric: 'Test Coverage', value: '115 pytest', context: 'End-to-end backend & RAG tests' },
          { metric: 'Data Isolation', value: 'Per-User', context: 'Firebase Auth + isolated retrieval' },
          { metric: 'Tooling', value: 'MCP Server', context: 'Exposed RAG tools for agent clients' }
        ],
        lessonsLearned: [
          'Grounding roadmaps in extracted skill gaps drastically improves recommendation relevance.',
          'Separating LLM provider retries from business logic keeps RAG pipelines testable.'
        ]
      }
    },
    {
      id: 'claimsense',
      number: '03',
      title: 'ClaimSense: AI Claims Triage on a Lakehouse',
      tagline: 'Bronze/Silver/Gold Delta Lakehouse & guarded LangGraph claims triage agent',
      category: 'aiml',
      description: 'Built a Bronze/Silver/Gold lakehouse that quarantines invalid records and reconciles every row (618 raw = 571 valid + 47 quarantined). Developed a LangGraph triage agent with guardrails (closed-set decisions, citation verification, prompt-injection isolation, human review), served via FastAPI and Streamlit.',
      technologies: ['Databricks', 'Delta Lake', 'LangGraph', 'Groq', 'FastAPI', 'Streamlit', 'Pydantic'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/ClaimSense',
      caseStudy: {
        problem: 'Insurance claims data contains malformed records and unstructured text that can silently corrupt analytics or trick LLM triage agents via prompt injection.',
        requirements: [
          'Bronze/Silver/Gold Delta Lakehouse with strict schema validation and row-level reconciliation',
          'Quarantine pipeline isolating invalid claims without silent data drops',
          'LangGraph triage agent enforcing closed-set decisions, citation verification, and prompt-injection isolation',
          'Human review workflow served via FastAPI and Streamlit'
        ],
        architectureOverview: 'Raw Claims -> Bronze Delta -> Silver Validation & Quarantine (571 valid + 47 quarantined) -> Gold Features -> Guarded LangGraph Agent (Groq) -> FastAPI & Streamlit.',
        engineeringDecisions: [
          {
            title: 'Zero-Drop Row Reconciliation',
            decision: 'Routed failed schema/quality records to a dedicated quarantine table and reconciled totals at every stage.',
            impact: 'Accounted for 100% of ingested rows (618 raw = 571 valid + 47 quarantined).'
          },
          {
            title: 'Multi-Layer Agent Guardrails',
            decision: 'Enforced Pydantic closed-set decisions, citation verification, prompt-injection isolation, and human review routing.',
            impact: 'Prevented hallucinated policy citations and unauthorized triage outcomes.'
          }
        ],
        implementationDetails: 'Built on Databricks and Delta Lake with a LangGraph + Groq agent, Pydantic schemas, FastAPI backend, and Streamlit review UI.',
        challenges: [
          'Isolating untrusted claim text so injected instructions cannot override triage policy.',
          'Ensuring every agent decision cites verifiable Gold-layer evidence.'
        ],
        results: [
          { metric: 'Row Reconciliation', value: '618 / 618', context: '571 valid + 47 quarantined' },
          { metric: 'Decision Safety', value: 'Closed-Set', context: 'Pydantic + citation verification' },
          { metric: 'Review Workflow', value: 'Human-in-Loop', context: 'FastAPI + Streamlit interface' }
        ],
        lessonsLearned: [
          'Data quality quarantine in the lakehouse is just as important as agent guardrails.',
          'Closed-set schemas and citation checks make agent outputs auditable.'
        ]
      }
    },
    {
      id: 'demandband',
      number: '04',
      title: 'DemandBand: Probabilistic Demand Forecasting',
      tagline: 'Quantile p10-p90 forecasting on M5 Walmart data & cost-based inventory ordering',
      category: 'aiml',
      description: 'Forecast weekly demand as p10–p90 ranges on M5 Walmart data using a leakage-free rolling backtest; reduced MASE by 59.1% with 80.9% interval coverage. Converted forecasts into cost-based order quantities, cutting simulated cost by 17.6% vs median ordering; served via a Dockerized FastAPI service.',
      technologies: ['Python', 'LightGBM', 'Keras', 'scikit-learn', 'FastAPI', 'Docker'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/probabilistic-demand-forecasting',
      caseStudy: {
        problem: 'Point forecasts hide demand uncertainty, leading to either costly stockouts or excess holding costs when translated directly into inventory orders.',
        requirements: [
          'Probabilistic p10-p90 weekly demand forecasting on M5 Walmart dataset',
          'Strict leakage-free rolling backtest evaluation pipeline',
          'Cost-based newsvendor/quantile order quantity optimization',
          'Dockerized FastAPI inference service'
        ],
        architectureOverview: 'M5 Walmart Time Series -> Leakage-Free Feature Pipeline -> LightGBM & Keras Quantile Models (p10-p90) -> Cost-Based Order Optimizer -> Dockerized FastAPI.',
        engineeringDecisions: [
          {
            title: 'Leakage-Free Rolling Backtest',
            decision: 'Computed lag and rolling features strictly within each expanding/rolling forecast cutoff.',
            impact: 'Eliminated future target leakage and produced trustworthy backtest metrics.'
          },
          {
            title: 'Cost-Based Quantile Ordering',
            decision: 'Mapped predicted p10-p90 distributions to asymmetric underage/overage cost-optimal quantities.',
            impact: 'Cut simulated inventory cost by 17.6% compared to naive median ordering.'
          }
        ],
        implementationDetails: 'Built with Python, LightGBM, Keras, scikit-learn, FastAPI, and Docker.',
        challenges: [
          'Maintaining calibrated 80% prediction intervals across intermittent demand SKUs.',
          'Preventing subtle time-series feature leakage across rolling splits.'
        ],
        results: [
          { metric: 'MASE Reduction', value: '-59.1%', context: 'Leakage-free rolling backtest' },
          { metric: 'Interval Coverage', value: '80.9%', context: 'p10-p90 target calibration' },
          { metric: 'Simulated Cost', value: '-17.6%', context: 'Compared to median ordering' }
        ],
        lessonsLearned: [
          'Forecast accuracy only creates business value when coupled with the downstream cost function.',
          'Strict temporal feature isolation is non-negotiable in time-series backtesting.'
        ]
      }
    },
    {
      id: 'sms-to-json',
      number: '05',
      title: 'SMS-to-JSON: Fine-Tuned LLM for Bank Transaction Parsing',
      tagline: 'QLoRA fine-tuned Qwen2.5-1.5B-Instruct for Indian bank/UPI SMS extraction',
      category: 'aiml',
      description: 'Fine-tuned Qwen2.5-1.5B-Instruct with QLoRA to parse Indian bank/UPI SMS into validated JSON, reaching 87.3% micro-F1 on held-out templates. Built a synthetic dataset with template-held-out and hand-written test sets; published the adapter on Hugging Face with a FastAPI demo.',
      technologies: ['Python', 'PyTorch', 'Hugging Face (PEFT/TRL)', 'QLoRA', 'FastAPI'],
      githubUrl: 'https://github.com/SatyamAnilkumarMishra/bank-sms-to-json-qlora',
      caseStudy: {
        problem: 'Indian bank and UPI transaction SMS messages vary wildly across banks and formats, making brittle regex parsers fail on unseen templates while large API LLMs are costly and slow.',
        requirements: [
          'Compact 1.5B open-weight model fine-tuned with QLoRA for structured JSON extraction',
          'Synthetic dataset generation with strict template-held-out and hand-written evaluation splits',
          'Schema-validated JSON output for amount, merchant, account, and transaction type',
          'Published Hugging Face adapter paired with a FastAPI inference demo'
        ],
        architectureOverview: 'Synthetic + Hand-Written SMS Dataset -> QLoRA Fine-Tuning (Qwen2.5-1.5B-Instruct, PEFT/TRL) -> Template-Held-Out Eval -> Hugging Face Adapter + FastAPI Demo.',
        engineeringDecisions: [
          {
            title: 'Template-Held-Out Evaluation Split',
            decision: 'Evaluated generalization on completely unseen bank SMS templates and hand-written messages.',
            impact: 'Verified true template generalization (87.3% micro-F1) rather than template memorization.'
          },
          {
            title: 'QLoRA on Qwen2.5-1.5B-Instruct',
            decision: 'Used 4-bit quantized LoRA adapters via PEFT/TRL instead of full fine-tuning.',
            impact: 'Enabled fast training and lightweight adapter distribution on Hugging Face.'
          }
        ],
        implementationDetails: 'Trained with PyTorch and Hugging Face PEFT/TRL using QLoRA on Qwen2.5-1.5B-Instruct, with a FastAPI demo serving validated JSON extractions.',
        challenges: [
          'Preventing synthetic data leakage across training and evaluation SMS formats.',
          'Enforcing consistent JSON field formatting across noisy real-world UPI strings.'
        ],
        results: [
          { metric: 'Held-Out Micro-F1', value: '87.3%', context: 'On unseen SMS templates' },
          { metric: 'Base Model', value: 'Qwen2.5-1.5B', context: 'QLoRA adapter via PEFT/TRL' },
          { metric: 'Deployment', value: 'HF + FastAPI', context: 'Published adapter & API demo' }
        ],
        lessonsLearned: [
          'Template-held-out splits are essential when training on synthetic text datasets.',
          'Small fine-tuned models outperform general-purpose prompts on narrow structured extraction tasks.'
        ]
      }
    }
  ] as Project[],

  techStack: [
    {
      category: 'LANGUAGES',
      code: '01_LANG',
      description: 'Core programming languages used for systems engineering, algorithm development, and production backends.',
      items: ['Python', 'Java', 'C++', 'SQL', 'TypeScript']
    },
    {
      category: 'BACKEND INFRASTRUCTURE',
      code: '02_BACKEND',
      description: 'High-performance microservices, REST APIs, asynchronous task distribution, and database architecture.',
      items: ['FastAPI', 'REST APIs', 'PostgreSQL', 'Redis', 'Celery', 'gRPC', 'AsyncIO']
    },
    {
      category: 'AI / ML SYSTEMS',
      code: '03_AI_ML',
      description: 'LLM infrastructure, vector search databases, retrieval architectures, and model evaluation harnesses.',
      items: ['LLMs', 'RAG Architectures', 'Embeddings', 'Vector Search (Qdrant/Pinecone)', 'Evaluation Harnesses', 'Prompt Engineering', 'LangChain Internals']
    },
    {
      category: 'TOOLS & DEVOPS',
      code: '04_TOOLS',
      description: 'Engineering tools, containerization runtime environments, and automated CI/CD infrastructure.',
      items: ['Git', 'Linux', 'Docker', 'Postman', 'VS Code', 'GitHub Actions', 'PyTest']
    },
    {
      category: 'SYSTEM ARCHITECTURE',
      code: '05_SYSTEMS',
      description: 'Foundational architectural paradigms for high-concurrency, fault-tolerant software systems.',
      items: ['APIs', 'Distributed Systems', 'Retrieval Systems', 'AI Pipelines', 'Event-Driven Architecture', 'Performance Profiling']
    }
  ] as TechDomain[],

  timeline: [
    {
      year: '2025 — PRESENT',
      role: 'Software & AI Engineer',
      area: 'AI Infrastructure & System Design',
      description: 'Architecting framework-independent evaluation harnesses, high-concurrency document processing engines, and production vector retrieval systems.',
      keyDeliverables: [
        'Designed zero-dependency LLM evaluation harness with custom async pipeline execution',
        'Implemented hybrid RAG search engine with Reciprocal Rank Fusion and re-ranking',
        'Optimized system latency profiles and API token consumption across enterprise deployments'
      ],
      techUsed: ['Python', 'FastAPI', 'Vector DB', 'AsyncIO', 'Docker', 'PyTest']
    },
    {
      year: '2024',
      role: 'Backend Systems Engineer',
      area: 'Microservices & Distributed Systems',
      description: 'Engineered high-throughput REST APIs, asynchronous task workers, and relational database schemas for enterprise applications.',
      keyDeliverables: [
        'Built scalable FastAPI microservices handling 50M+ monthly requests',
        'Designed Redis-backed distributed task queue resulting in 42% latency reduction',
        'Established automated CI/CD regression testing suites and telemetry dashboards'
      ],
      techUsed: ['Python', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'Git']
    },
    {
      year: '2023',
      role: 'Software Developer & AI Researcher',
      area: 'Applied Machine Learning & Backend',
      description: 'Researched retrieval algorithms, semantic search optimization, and automated data ingestion pipelines.',
      keyDeliverables: [
        'Developed end-to-end NLP data processing pipeline for multi-format document sets',
        'Created custom BM25 + vector hybrid scoring algorithms for enterprise search',
        'Authored technical documentation and engineering specifications for system components'
      ],
      techUsed: ['Python', 'Java', 'SQL', 'Scikit-Learn', 'REST APIs']
    },
    {
      year: '2022',
      role: 'Systems Software Engineer',
      area: 'Algorithms & Core Software',
      description: 'Focused on low-level system design, multi-threaded algorithm efficiency, and object-oriented software engineering.',
      keyDeliverables: [
        'Built multi-threaded utility libraries in C++ and Java with optimized memory usage',
        'Designed relational database schemas with complex indexing and query tuning',
        'Collaborated on open-source developer tooling and utility libraries'
      ],
      techUsed: ['C++', 'Java', 'SQL', 'Data Structures', 'Git']
    }
  ] as TimelineItem[],

  articles: [
    {
      id: 'llm-eval-harness-frameworkless',
      number: '01',
      title: 'Building an LLM Evaluation Harness Without Using a Framework',
      date: 'OCT 2025',
      category: 'AI SYSTEMS',
      readTime: '8 MIN READ',
      excerpt: 'Why relying on heavy AI frameworks obscures evaluation signals, and how to write a zero-dependency, asynchronous evaluation loop in pure Python.',
      content: `### Executive Summary

Most developer teams adopting Large Language Models quickly hit a wall: commercial frameworks abstract away the execution loop, making it nearly impossible to pinpoint whether a benchmark failure is caused by model drift, prompt alterations, or framework overhead.

In this guide, we engineer a zero-dependency LLM evaluation harness from scratch using standard Python libraries and \`asyncio\`.

---

### Key Architectural Pillars

1. **Isolation of Model Adapters**: Standardize API interfaces so model targets (OpenAI, Anthropic, local vLLM) are plug-and-play.
2. **Deterministic Pre-Filtering**: Execute fast, cost-free regex and schema checks before calling expensive LLM-as-a-judge evaluators.
3. **Async Rate-Limited Execution**: Control concurrent requests using asyncio Semaphores to satisfy model provider token/minute quotas.
4. **Structured Artifact Output**: Generate raw JSON metrics and JUnit XML for native CI/CD pipeline integration.

---

### The Minimal Evaluation Loop

\`\`\`python
import asyncio
import time

async def run_eval_batch(test_cases, adapter, metrics, concurrency_limit=10):
    semaphore = asyncio.Semaphore(concurrency_limit)
    results = []
    
    async def eval_single(test_case):
        async with semaphore:
            start = time.perf_counter()
            output = await adapter.generate(test_case.prompt)
            duration = time.perf_counter() - start
            
            scores = {m.name: m.evaluate(output, test_case.expected) for m in metrics}
            return {
                "id": test_case.id,
                "passed": all(s > 0.8 for s in scores.values()),
                "scores": scores,
                "latency_ms": round(duration * 1000, 2)
            }
            
    tasks = [eval_single(tc) for tc in test_cases]
    return await asyncio.gather(*tasks)
\`\`\`

---

### Conclusion

By taking control of your evaluation harness, you reduce dependency lock-in, decrease test suite runtime by over 50%, and gain total transparency into model performance.`
    },
    {
      id: 'retrieval-quality-rag',
      number: '02',
      title: 'Understanding Retrieval Quality & Reranking in RAG',
      date: 'AUG 2025',
      category: 'RETRIEVAL / RAG',
      readTime: '12 MIN READ',
      excerpt: 'An in-depth analysis of why simple vector search fails for technical domain data, and how Reciprocal Rank Fusion (RRF) with Cross-Encoders resolves context loss.',
      content: `### The Limits of Pure Dense Retrieval

Dense vector embeddings represent text as mathematical vectors in high-dimensional space. While excellent at capturing general semantic context, they suffer from two major flaws when applied to technical software domain data:

1. **Acronym & Identifier Blindness**: High-dimensional cosine distance frequently treats exact code tokens (e.g., \`FastAPI\`, \`MRR@10\`, \`DLQ\`) as generic words.
2. **The "Lost in the Middle" Phenomenon**: Large context windows tend to ignore chunks situated in the middle of long retrieve payloads.

---

### The Two-Stage Hybrid Architecture

To guarantee high retrieval precision (MRR@10 > 0.90), modern AI infrastructure uses a two-stage hybrid pipeline:

\`\`\`
User Query
    │
    ├──► Dense Vector Search (Qdrant / HNSW Index)   ──► Top 50 Chunks ┐
    │                                                                 ├─► RRF Fusion ─► Cross-Encoder Reranker ─► Top 5 Context
    └──► Sparse Keyword Search (BM25 Lexical Index)  ──► Top 50 Chunks ┘
\`\`\`

#### Stage 1: Fast Hybrid Retrieval & RRF
Reciprocal Rank Fusion calculates a combined score for each document based on its rank positions:

$$RRF\\_Score(d) = \\sum_{m \\in M} \\frac{1}{k + r_m(d)}$$

Where $k=60$ is a constant smoothing factor and $r_m(d)$ is document rank in system $m$.

#### Stage 2: Cross-Encoder Reranking
Pass the top 30 merged candidate chunks through a cross-encoder model (e.g., Cohere Rerank or BGE-Reranker-Large) which processes the query and chunk simultaneously to output a true relevance probability score.

---

### Key Takeaways

- Never rely on dense vector search alone for technical documentation.
- Implement hybrid dense + sparse search with RRF scoring.
- Reranking adds 30ms latency but yields a 35%+ increase in answer precision.`
    },
    {
      id: 'reliable-llm-pipelines',
      number: '03',
      title: 'Designing Reliable Multi-Agent LLM Pipelines',
      date: 'JUN 2025',
      category: 'SYSTEM DESIGN',
      readTime: '10 MIN READ',
      excerpt: 'Architectural strategies for managing state, handling API failures, and enforcing strict schema contracts across multi-stage agent workflows.',
      content: `### The Fallacy of Autonomous Agent Networks

Unstructured autonomous agent frameworks often fail in production due to compounding state corruption, infinite loops, and unconstrained API token consumption.

To build reliable enterprise AI pipelines, engineers must replace open-ended agent loops with **Deterministic Finite State Machines (FSM)**.

---

### Core Principles for Production AI Pipelines

1. **Strict Type Safety at Boundaries**: Mandate Pydantic / JSON-Schema validation for every inter-stage message payload.
2. **Explicit State Persistence**: Record state transitions in an append-only event log (PostgreSQL / Redis) before transitioning to the next node.
3. **Fallback & Retry Circuit Breakers**: Wrap LLM calls with automated retries, model downgrades (e.g., fallback from GPT-4o to Claude Sonnet), and human-in-the-loop review queues.

---

### Production Telemetry Checklist

- [x] Track Token Input/Output count per pipeline step
- [x] Monitor P99 latency at individual node levels
- [x] Log schema violation rates across model endpoints
- [x] Enforce maximum step recursion caps`
    }
  ] as Article[],

  metrics: {
    totalCommits: '1,482',
    activeRepositories: '34',
    pullRequests: '198',
    codeReviews: '312',
    systemUptime: '99.98%',
    evaluationsRun: '142,500+'
  }
};
