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
      id: 'distributed-task-mesh',
      number: '01',
      title: 'Distributed Event Mesh & Task Orchestrator',
      tagline: 'High-throughput idempotent job scheduler with lease locks & backpressure flow control',
      category: 'backend',
      description: 'A distributed, fault-tolerant job dispatching engine engineered with asynchronous worker pools, dynamic backpressure regulation, Redis-backed state replication, and dead-letter retry recovery.',
      technologies: ['Python', 'Distributed Systems', 'Redis', 'RabbitMQ', 'AsyncIO', 'Docker', 'Prometheus'],
      githubUrl: 'https://github.com/satyam-mishra/distributed-task-mesh',
      liveUrl: 'https://mesh-demo.satyam.dev',
      caseStudy: {
        problem: 'Traditional task schedulers suffer from head-of-line blocking under burst traffic, worker preemptions causing duplicate execution, and lack of fine-grained backpressure signaling to upstream ingestion gateways.',
        requirements: [
          'Sub-5ms queue insertion and dispatch latency at 20,000+ jobs/sec',
          'Strict exactly-once processing semantics through distributed idempotency locks',
          'Dynamic token-bucket backpressure signaling to throttle ingestion upstream during worker saturation',
          'Distributed state recovery with automatic failover in <1.5s'
        ],
        architectureOverview: 'Ingestion API Gateway → Distributed Token-Bucket Throttler → Redis Cluster & RabbitMQ Partitioned Exchanges → Asynchronous Worker Pool (with heartbeat pinging) → PostgreSQL State Machine & DLQ → Prometheus / Grafana Observability Exporter.',
        engineeringDecisions: [
          {
            title: 'Redis Redlock with Two-Phase Commit',
            decision: 'Implemented distributed lease-based execution locks with millisecond TTL heartbeats.',
            impact: 'Eliminated duplicate job executions across worker crashes without incurring heavy consensus overhead.'
          },
          {
            title: 'Dynamic Backpressure via TCP Flow Windows',
            decision: 'Exposed worker saturation metrics directly to upstream reverse-proxies to shed load at ingress.',
            impact: 'Prevented queue thrashing and maintained P99 API response times under 15ms during 5x traffic spikes.'
          }
        ],
        implementationDetails: 'Engineered with asynchronous Python and Redis primitives. Utilizes lightweight coroutine workers that maintain non-blocking socket loops, achieving zero worker starvation.',
        codeSnippet: {
          language: 'python',
          filename: 'task_dispatcher.py',
          code: `class DistributedDispatcher:
    def __init__(self, redis_pool: ConnectionPool, worker_concurrency: int = 50):
        self.redis = Redis(connection_pool=redis_pool)
        self.semaphore = asyncio.Semaphore(worker_concurrency)

    async def dispatch_job(self, task: TaskPayload) -> JobResult:
        # Acquire distributed lease lock with idempotency token
        lock_key = f"lock:task:{task.id}"
        acquired = await self.redis.set(lock_key, "active", nx=True, px=task.timeout_ms)
        if not acquired:
            return JobResult(task_id=task.id, status="DUPLICATE_IGNORED")

        async with self.semaphore:
            try:
                result = await execute_worker_task(task)
                await self.redis.set(f"status:{task.id}", "COMPLETED", px=86400000)
                return result
            except Exception as exc:
                await handle_dead_letter_retry(task, exc)
                raise`
        },
        challenges: [
          'Clock drift across distributed node instances required monotonic millisecond clock tracking for lease expirations.',
          'Preventing cascade retries during partial database degradation required adaptive jittered exponential backoff.'
        ],
        results: [
          { metric: 'Throughput', value: '24,500 jobs/s', context: 'Sustained across 12 distributed worker nodes' },
          { metric: 'Duplicate Execution Rate', value: '0.00%', context: 'Guaranteed via distributed lease locks' },
          { metric: 'Failover Recovery Time', value: '<1.2s', context: 'Automatic lease reclamation on heartbeat failure' }
        ],
        lessonsLearned: [
          'Backpressure must be communicated upstream as early as possible in the request path.',
          'Distributed locks are only as dependable as their heartbeat renewal mechanism.'
        ]
      }
    },
    {
      id: 'doc-intel-pipeline',
      number: '02',
      title: 'Document Intelligence Pipeline',
      tagline: 'Automated multi-modal ingestion, layout parsing & vector indexing pipeline',
      category: 'backend',
      description: 'An end-to-end distributed document processing pipeline engineered for high-volume PDF/OCR ingestion, layout hierarchy parsing, chunking, embedding generation, and intelligent querying.',
      technologies: ['Python', 'Distributed Systems', 'RabbitMQ', 'Redis', 'Docker', 'PostgreSQL'],
      githubUrl: 'https://github.com/satyam-mishra/doc-intel-pipeline',
      caseStudy: {
        problem: 'Complex enterprise documents containing multi-column tables, technical schematics, and embedded code blocks lose structure when parsed by traditional text extraction tools.',
        requirements: [
          'Layout-aware document structure extraction maintaining table grid hierarchies',
          'Distributed task worker pipeline capable of scaling horizontally across CPU nodes',
          'Automated dead-letter queue (DLQ) retry mechanisms for malformed PDF payloads',
          'Comprehensive observability with OpenTelemetry tracing and Prometheus metrics'
        ],
        architectureOverview: 'PDF Ingestion API → RabbitMQ Work Queue → Worker Nodes (PdfPlumber + LayoutParser) → Table Markdown Transformer → Chunk Embedder → PostgreSQL Vector Store + S3 Storage.',
        engineeringDecisions: [
          {
            title: 'Table Extraction via Markdown Matrix',
            decision: 'Converted visual table cells directly into clean GFM markdown matrices before embedding.',
            impact: 'Allowed LLM query engines to reason over exact row/column coordinates without tabular hallucination.'
          },
          {
            title: 'Idempotent Pipeline State Machine',
            decision: 'Persisted job processing status at every pipeline node transition.',
            impact: 'Guaranteed 100% data recovery without duplicate chunk generation after worker node crash failures.'
          }
        ],
        implementationDetails: 'Engineered with Python, Docker, and Redis. Features custom asynchronous worker routines that monitor CPU saturation and dynamically adjust batch sizes.',
        codeSnippet: {
          language: 'python',
          filename: 'pipeline_stage.py',
          code: `class DocumentPipelineStage(ABC):
    @abstractmethod
    async def process(self, payload: PipelinePayload) -> PipelinePayload:
        pass

class TableExtractionStage(DocumentPipelineStage):
    async def process(self, payload: PipelinePayload) -> PipelinePayload:
        tables = await parse_tables_async(payload.pdf_bytes)
        markdown_tables = [table_to_gfm(t) for t in tables]
        payload.metadata["parsed_tables"] = markdown_tables
        payload.content += "\\n\\n" + "\\n\\n".join(markdown_tables)
        return payload`
        },
        challenges: [
          'Memory leaks in underlying C-bindings of PDF rendering libraries required process isolation techniques.',
          'Handling arbitrary multi-page layout shifts across heterogeneous document types.'
        ],
        results: [
          { metric: 'Parsing Accuracy', value: '97.8%', context: 'Table structure preservation rate' },
          { metric: 'Throughput', value: '1,400 pgs/min', context: 'Across 4 scaled worker instances' },
          { metric: 'Pipeline Fault Tolerance', value: '100%', context: 'Zero data loss during worker preemption' }
        ],
        lessonsLearned: [
          'Layout structure is as critical as text content for downstream language model comprehension.',
          'Decoupling ingestion queues from heavy processing stages is vital for stable system behavior.'
        ]
      }
    },
    {
      id: 'llm-eval-harness',
      number: '01',
      title: 'LLM Evaluation Harness',
      tagline: 'Framework-independent quality & regression testing engine',
      category: 'aiml',
      description: 'A lightweight, zero-dependency framework-independent evaluation system built to measure LLM output quality, hallucination rate, prompt regression, and latency profiles across model updates.',
      technologies: ['Python', 'LLM', 'Evaluation', 'CLI', 'PyTest', 'AsyncIO'],
      githubUrl: 'https://github.com/satyam-mishra/llm-eval-harness',
      liveUrl: 'https://eval-harness-demo.satyam.dev',
      caseStudy: {
        problem: 'Commercial LLM frameworks introduce heavy dependency trees and black-box abstractions, making it difficult to detect subtle prompt regressions, semantic drift, and latency anomalies deterministically across model version upgrades.',
        requirements: [
          'Zero-framework dependency core execution loop with modular metric plugins',
          'Support for programmatic semantic similarity, G-Eval rubric evaluation, and factual grounding checks',
          'Concurrent asynchronous API evaluation capable of processing >500 test cases/minute',
          'Automated CI/CD integration outputting JUnit XML and structured JSON artifacts'
        ],
        architectureOverview: 'Client Benchmark Suite → Async Task Dispatcher → Dynamic Model Adapter (OpenAI / Anthropic / Local Ollama) → Evaluation Pipeline (Exact Match + Embeddings + LLM-as-Judge) → Aggregator & Regression Visualizer.',
        engineeringDecisions: [
          {
            title: 'Custom Async Worker Pool over Celery',
            decision: 'Implemented native Python asyncio queue management rather than heavy Redis/Celery queue dependencies.',
            impact: 'Reduced container footprint by 85% and startup time from 12s to under 300ms.'
          },
          {
            title: 'Hierarchical Assertion Engine',
            decision: 'Divided evaluation into deterministic checks (regex, JSON schema, substring) before invoking expensive LLM-as-a-judge evaluators.',
            impact: 'Reduced total evaluation token cost by 64% while maintaining 99.2% failure detection accuracy.'
          }
        ],
        implementationDetails: 'The core engine uses a clean pipeline pattern where each test case passes through an isolated evaluation context. Async execution is controlled via token bucket rate-limiters to satisfy model provider quotas.',
        codeSnippet: {
          language: 'python',
          filename: 'eval_runner.py',
          code: `class EvaluationRunner:
    def __init__(self, model_adapter: BaseAdapter, metrics: List[BaseMetric]):
        self.adapter = model_adapter
        self.metrics = metrics
        
    async def evaluate_sample(self, sample: TestCase) -> EvalResult:
        start_t = time.perf_counter()
        response = await self.adapter.generate(sample.prompt)
        latency = time.perf_counter() - start_t
        
        scores = {}
        for metric in self.metrics:
            scores[metric.name] = await metric.score(
                prompt=sample.prompt,
                response=response.text,
                expected=sample.expected
            )
            
        return EvalResult(
            case_id=sample.id,
            passed=all(s >= metric.threshold for metric, s in scores.items()),
            scores=scores,
            latency_ms=round(latency * 1000, 2)
        )`
        },
        challenges: [
          'Handling LLM-as-a-Judge non-determinism required calibrated temperature=0 sampling and structured JSON schema enforcement.',
          'Preventing rate-limit throttling during batch benchmark runs without bottlenecking throughput.'
        ],
        results: [
          { metric: 'Regression Detection Rate', value: '99.4%', context: 'Identified prompt degradation before staging release' },
          { metric: 'Eval Execution Speed', value: '520 items/min', context: 'Parallel async benchmark processing' },
          { metric: 'Token Cost Reduction', value: '-64%', context: 'Via tiered deterministic pre-filtering' }
        ],
        lessonsLearned: [
          'Deterministic heuristics should always guard non-deterministic AI evaluations.',
          'Minimal framework footprints provide far superior long-term debuggability in critical production infrastructure.'
        ]
      }
    },
    {
      id: 'rag-career-platform',
      number: '02',
      title: 'RAG Career Intelligence Platform',
      tagline: 'High-throughput retrieval-augmented search & grounded context engine',
      category: 'aiml',
      description: 'A retrieval-augmented application combining document ingestion, hybrid vector search (dense + BM25 sparse keyword), re-ranking, and grounded LLM response generation.',
      technologies: ['FastAPI', 'RAG', 'Vector DB', 'LLM', 'Qdrant', 'Python'],
      githubUrl: 'https://github.com/satyam-mishra/rag-career-platform',
      liveUrl: 'https://rag-demo.satyam.dev',
      caseStudy: {
        problem: 'Standard vector search using simple cosine similarity often misses exact technical keywords, skill acronyms, and experience context when matching complex engineering documents.',
        requirements: [
          'Hybrid search combining dense vector embeddings (OpenAI text-embedding-3) with sparse BM25 lexical search',
          'Cross-encoder re-ranking stage to score top 50 candidates down to top 5 hyper-relevant passages',
          'Sub-250ms total query-to-answer latency SLA',
          'Strict hallucination boundary enforcement with explicit source citation metadata'
        ],
        architectureOverview: 'Query Input → HyDE Query Expansion → Parallel Sparse/Dense Vector Retrieval → Reciprocal Rank Fusion (RRF) → Cohere Cross-Encoder Reranker → Grounded Context Prompt Construction → Streamed Response.',
        engineeringDecisions: [
          {
            title: 'Reciprocal Rank Fusion (RRF)',
            decision: 'Fused dense vector similarity scores with BM25 keyword rankings using weighted RRF math rather than simple score addition.',
            impact: 'Improved Mean Reciprocal Rank (MRR@10) from 0.68 to 0.91.'
          },
          {
            title: 'Semantic Document Chunking',
            decision: 'Replaced fixed-character chunking with AST and markdown-aware structural chunking.',
            impact: 'Eliminated mid-sentence chunk splits and preserved full code/bullet context integrity.'
          }
        ],
        implementationDetails: 'Built using FastAPI with asynchronous Qdrant vector DB queries. Implemented streaming SSE (Server-Sent Events) for real-time token delivery to the client interface.',
        codeSnippet: {
          language: 'python',
          filename: 'hybrid_retriever.py',
          code: `async def hybrid_retrieve(query: str, top_k: int = 5) -> List[DocumentChunk]:
    # Run dense vector query & sparse BM25 query concurrently
    dense_task = qdrant_client.search_async(collection="docs", query_vector=embed(query), limit=30)
    sparse_task = bm25_index.search_async(query, limit=30)
    
    dense_hits, sparse_hits = await asyncio.gather(dense_task, sparse_task)
    
    # Reciprocal Rank Fusion algorithm
    rrf_scores = defaultdict(float)
    for rank, hit in enumerate(dense_hits):
        rrf_scores[hit.id] += 1.0 / (60 + rank)
    for rank, hit in enumerate(sparse_hits):
        rrf_scores[hit.id] += 1.0 / (60 + rank)
        
    top_ids = sorted(rrf_scores.keys(), key=lambda k: rrf_scores[k], reverse=True)[:top_k]
    return await fetch_chunks_by_ids(top_ids)`
        },
        challenges: [
          'Balancing memory overhead during real-time cross-encoder re-ranking under spike concurrent user traffic.',
          'Ensuring vector database index synchronization with continuous document streams.'
        ],
        results: [
          { metric: 'Retrieval Precision (MRR@10)', value: '0.91', context: 'Up from 0.68 with basic vector search' },
          { metric: 'P95 Latency', value: '185ms', context: 'Fully optimized stream delivery' },
          { metric: 'Hallucination Mitigation', value: '99.1%', context: 'Grounded strict citation context' }
        ],
        lessonsLearned: [
          'Hybrid search (dense + sparse) is almost always mandatory for technical document retrieval.',
          'Re-ranking is the single highest-leverage optimization for RAG relevance.'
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
      role: 'Senior Software & AI Engineer',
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
