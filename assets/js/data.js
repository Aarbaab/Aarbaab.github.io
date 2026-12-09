/* =====================================================================
   PORTFOLIO CONTENT — edit this file to change any text on the site.
   You never need to touch index.html, style.css or main.js for content.

   PLACEHOLDERS: any value that starts with "[[" is treated as "not filled
   in yet". Links/buttons with a placeholder value are HIDDEN on the site
   until you replace them with a real URL. Open the browser console to see
   a list of placeholders that are still unfilled.

   TOGGLES: look for `show...: true/false` to turn optional items on/off.
   ===================================================================== */

window.PORTFOLIO = {
  /* ---------- 1. Identity and contact ---------- */
  identity: {
    name: "Mohammed Danial Shaikh",
    shortName: "Danial",
    initials: "DS",
    headline: "Full Stack and AI Engineer",
    keywords: ["Python", "TypeScript", "Next.js", "FastAPI", "LLMs", "RAG", "Docker", "AWS"],
    pitch:
      "I build and ship real products end to end: a live platform used by real customers, and a real-time AI phone agent taken from proof of concept to a deployed product.",
    shortPitch: "I build and ship real products end to end, from the first requirement to production.",
    badge: "Open to work · Victoria, BC · PGWP, no sponsorship needed",
    location: "Victoria, British Columbia, Canada",
    workStatus: "Open work permit (PGWP), no sponsorship needed",
    openTo: "Remote, hybrid, or relocating anywhere in Canada",
    email: "danialshaikh05@gmail.com",

    phone: "(250) 879-5048",
    showPhone: false, // keep OFF unless you want your phone number public

    linkedin: "https://www.linkedin.com/in/mohammeddanialshaikh/",
    github: "https://github.com/Aarbaab",
    kaggle: "[[https://www.kaggle.com/your-username]]", // optional
    resume: "assets/Danial_Shaikh_Resume.pdf",
    photo: "[[assets/profile.jpg]]" // optional; a "DS" monogram is shown until set
  },

  /* ---------- Hero quick facts (all taken from the content below) ---------- */
  quickFacts: [
    { value: "2", label: "live products shipped" },
    { value: "IEEE", label: "first-author paper in IEEE Xplore" },
    { value: "3", label: "languages my AI phone agent speaks" },
    { value: "M.S.", label: "Data Science, TRU (2026)" }
  ],

  /* ---------- Hero code card (typed out on load) ---------- */
  heroCode: [
    ["const", "danial", "= {"],
    ["role", "\"Full Stack and AI Engineer\""],
    ["based", "\"Victoria, BC\""],
    ["status", "\"PGWP · no sponsorship needed\""],
    ["shipping", "[\"Restkore\", \"Switchboard\"]"],
    ["rule", "\"The AI talks. Code decides.\""],
    ["openTo", "\"Remote · Hybrid · Anywhere in Canada\""]
  ],

  /* ---------- 3. About ---------- */
  about: {
    paragraphs: [
      "I'm an engineer who likes owning things from the first conversation to production. I built and run Restkore, a live e-commerce platform for a real business, where I handle everything from the database and AI assistant to the CI/CD pipeline, domain, DNS, and SSL. I also built Switchboard, a real-time AI phone agent that answers, qualifies, and routes calls in English, French, and Spanish. My rule for it is simple: the AI talks, but code makes the decisions.",
      "Alongside that, I work as a Research Assistant at Thompson Rivers University, building reproducible AI pipelines, and I'm the first author of a paper published in IEEE Xplore. I recently completed my M.S. in Data Science.",
      "I care about shipping fast without lowering the bar: tested releases, code review, and AI that stays reliable and auditable. I'm looking for an early-career role at a startup where I can own real problems and learn from strong engineers."
    ],
    lookingFor:
      "Early-career engineering role at a startup, building real products across AI, full stack, and platform work. Ownership, fast shipping, and mentors. Victoria, BC; open to remote or relocating anywhere in Canada.",
    principles: [
      { title: "Own it end to end", text: "From the first conversation with the owner to DNS, SSL and production monitoring." },
      { title: "The AI talks. Code decides.", text: "LLMs hold the conversation; deterministic code makes the decisions, and every decision is logged." },
      { title: "Ship fast, keep the bar", text: "Tested releases, code review, and AI that stays reliable and auditable." }
    ]
  },

  /* ---------- 4 + 5. Featured projects ---------- */
  featured: [
    {
      id: "restkore",
      name: "Restkore",
      kicker: "Live client platform",
      role: "Freelance Full Stack Developer · paid contract · Mar 2026 to present",
      oneLiner:
        "A live e-commerce platform for a real mattress and pillow business in India, designed, built, hosted, and maintained solely by me.",
      what:
        "Online store for premium mattresses, pillows, and travel neck pillows (black-and-gold design), with an AI support assistant (\"RestBot\") and WhatsApp-first ordering.",
      tagline: null,
      links: [{ label: "Live site", url: "https://www.restkore.in", primary: true }],
      labels: ["Private client repo"],
      note: null,
      credit: null,
      tags: [
        "Next.js", "React", "TypeScript", "Prisma", "PostgreSQL (Supabase)", "NextAuth.js", "Zod",
        "Gemini (RestBot)", "Razorpay (test mode)", "AWS S3", "AWS SES", "Upstash", "Vercel",
        "GitHub Actions", "Playwright"
      ],
      highlights: ["RAG AI assistant", "CI/CD with E2E tests", "TOTP 2FA + audit log", "Domain, DNS & SSL"],
      flow: {
        title: "How a change reaches production",
        steps: [
          { label: "Change pushed", detail: "Every change goes through the GitHub repository. Secrets are kept out of the repo." },
          { label: "GitHub Actions", detail: "A CI/CD pipeline runs automatically on every change." },
          { label: "Playwright E2E", detail: "End-to-end tests exercise the real user flows." },
          { label: "Gate", detail: "Failed builds are blocked from deploying." },
          { label: "Vercel", detail: "Passing builds deploy to production on Vercel, monitored through Vercel logs." }
        ]
      },
      howIBuiltIt: [
        "Learned how the business runs on a video call with the owner, wrote the requirements, designed the PostgreSQL schema, and built the platform in Next.js and TypeScript.",
        "Built RestBot, a retrieval-augmented (RAG) AI support assistant on the Gemini API that answers customer questions from the product knowledge base. Measured it with precision and recall on real conversations and fixed retrieval root causes. Customers have used it for months.",
        "Added WhatsApp-first ordering and the chatbot after owner feedback asking for more customer interaction.",
        "CI/CD: a GitHub Actions pipeline runs Playwright end-to-end tests on every change and blocks failed builds from deploying. Secrets are kept out of the repository.",
        "Security: verified payment webhook signatures, request validation with Zod, role-based admin access, TOTP two-factor login, an admin audit log, and rate limiting with Upstash.",
        "Infrastructure: set up the domain, DNS records, and SSL certificate myself; hosted on Vercel; production monitored through Vercel logs; AWS S3 for media and AWS SES for email.",
        "Trained the business owner on orders, product uploads, and all admin features."
      ]
    },
    {
      id: "switchboard",
      name: "Switchboard",
      kicker: "Real-time AI phone agent",
      role: "Designed and built by Danial Shaikh",
      oneLiner:
        "A real-time AI phone agent that answers a company's phone line, qualifies callers, and routes them live to the best-matched provider.",
      what: null,
      tagline: "The AI talks. Code decides.",
      links: [
        { label: "Live demo", url: "https://switchboard-oue1.onrender.com/#/home", primary: true },
        { label: "Source code", url: "https://github.com/Aarbaab/switchboard" }
      ],
      labels: ["Demo providers and data are fictional"],
      note: "Hosted on a free tier; the first load can take up to a minute.",
      credit: null,
      tags: [
        "Python", "FastAPI", "WebSockets", "Gemini Live API", "OpenAI Realtime API", "Twilio Media Streams",
        "SQLite", "Vanilla JavaScript", "Web Audio / AudioWorklet", "Web Speech API", "Hand-built SVG charts",
        "YAML configuration", "pytest", "Docker", "Render"
      ],
      highlights: ["English · French · Spanish", "Bid-based routing auction", "Barge-in handling", "Kill switch + audit log"],
      flow: {
        title: "Life of a call",
        steps: [
          { label: "Caller dials", detail: "Audio streams through FastAPI WebSockets (Twilio Media Streams for phone lines)." },
          { label: "AI talks", detail: "Gemini Live / OpenAI Realtime holds the conversation, discloses it's an AI, and handles barge-in and silence." },
          { label: "Qualifies", detail: "Qualifies the caller in English, French, or Spanish. Payment-card details are redacted." },
          { label: "Code decides", detail: "A deterministic rules engine (YAML-configured) decides price and eligibility. The AI never does." },
          { label: "Routes live", detail: "A bid-based routing auction picks the best-matched provider, and every decision is logged." }
        ]
      },
      howIBuiltIt: [
        "Real-time voice: streams audio through FastAPI WebSockets to the Gemini Live and OpenAI Realtime APIs. A voice bridge handles barge-in (caller interrupts), silence, time limits, and payment-card redaction.",
        "Multilingual: qualifies callers in English, French, and Spanish.",
        "Deterministic decisions: the AI holds the conversation but never decides price, eligibility, or which provider gets the call. A deterministic rules engine with a bid-based routing auction decides, and every decision is logged.",
        "Configurable: business rules live in YAML configuration.",
        "Analytics: conversion, margin by traffic source, unmet demand, and alerts, with hand-built SVG charts.",
        "Experimentation: A/B testing with confidence intervals.",
        "Safety: AI disclosure to callers, emergency handling, prompt-injection protection, a kill switch, an audit log, and \"press 0 for a person\" hand-off.",
        "Phone-ready: Twilio Media Streams integration.",
        "Quality: releases gated by pytest and role-played AI test callers; containerized with Docker and deployed to the cloud."
      ]
    }
  ],

  /* ---------- Under the hood: interactive architecture diagrams ----------
     Each node sits on a grid: col (left → right) and row (top → bottom).
     kind: "input" | "code" | "ai" | "human"  (sets the colour/legend)
     mine: true marks parts I built (used where the wider system is a team's).
     trace: the order nodes light up when you press "Trace the flow".        */
  architecture: [
    {
      id: "switchboard",
      tab: "Switchboard",
      title: "Real-time AI phone agent",
      caption: "Orange = AI. Grey = deterministic code. The AI holds the conversation; code makes every decision.",
      nodes: [
        { id: "caller", col: 0, row: 1, kind: "input", title: "Caller", sub: "Phone or browser", text: "Calls come in over a phone line through Twilio Media Streams, or through the browser demo (Web Audio / AudioWorklet)." },
        { id: "ws", col: 1, row: 1, kind: "code", title: "FastAPI WebSockets", sub: "Real-time audio", text: "Streams audio both ways in real time between the caller and the voice models." },
        { id: "safety", col: 1, row: 2, kind: "code", title: "Safety layer", sub: "Kill switch · press 0", text: "AI disclosure to callers, emergency handling, prompt-injection protection, a kill switch, and \"press 0 for a person\" hand-off." },
        { id: "bridge", col: 2, row: 1, kind: "code", title: "Voice bridge", sub: "Barge-in · redaction", text: "Handles barge-in (the caller interrupts), silence, time limits, and payment-card redaction." },
        { id: "llm", col: 2, row: 0, kind: "ai", title: "Gemini Live / OpenAI Realtime", sub: "EN · FR · ES", text: "Holds the conversation and qualifies the caller in English, French, or Spanish. It never decides price, eligibility, or routing." },
        { id: "rules", col: 3, row: 1, kind: "code", title: "Rules engine", sub: "YAML-configured", text: "A deterministic rules engine decides price and eligibility. Business rules live in YAML configuration." },
        { id: "audit", col: 3, row: 2, kind: "code", title: "Audit log", sub: "Every decision", text: "Every decision is logged, so any call can be explained after the fact." },
        { id: "auction", col: 4, row: 1, kind: "code", title: "Routing auction", sub: "Bid-based", text: "A bid-based routing auction picks the best-matched provider for the call." },
        { id: "analytics", col: 4, row: 2, kind: "code", title: "Analytics + A/B tests", sub: "Hand-built SVG charts", text: "Conversion, margin by traffic source, unmet demand, and alerts, plus A/B testing with confidence intervals." },
        { id: "provider", col: 5, row: 1, kind: "human", title: "Provider", sub: "Live transfer", text: "The caller is routed live to the winning provider. (Demo providers and data are fictional.)" }
      ],
      edges: [["caller", "ws"], ["ws", "bridge"], ["safety", "bridge"], ["bridge", "llm"], ["bridge", "rules"], ["rules", "auction"], ["rules", "audit"], ["auction", "provider"], ["audit", "analytics"]],
      trace: ["caller", "ws", "bridge", "llm", "rules", "auction", "provider", "audit", "analytics"]
    },
    {
      id: "restkore",
      tab: "Restkore",
      title: "Live e-commerce platform",
      caption: "Everything here was designed, built, deployed, and maintained by me, from the schema to DNS and SSL.",
      nodes: [
        { id: "wa", col: 0, row: 0, kind: "human", title: "WhatsApp ordering", sub: "Owner's request", text: "WhatsApp-first ordering, added after the owner asked for more customer interaction." },
        { id: "customer", col: 0, row: 1, kind: "input", title: "Customer", sub: "Mattresses · pillows", text: "Shoppers browse premium mattresses, pillows, and travel neck pillows in a black-and-gold store." },
        { id: "ci", col: 0, row: 2, kind: "code", title: "GitHub Actions", sub: "Playwright E2E gate", text: "Every change runs Playwright end-to-end tests; failed builds are blocked from deploying. Secrets stay out of the repo." },
        { id: "app", col: 1, row: 1, kind: "code", title: "Next.js app on Vercel", sub: "TypeScript · Zod · Upstash", text: "Next.js, React, and TypeScript on Vercel. Requests are validated with Zod and rate-limited with Upstash. Domain, DNS, and SSL set up by me." },
        { id: "bot", col: 2, row: 0, kind: "ai", title: "RestBot", sub: "RAG on Gemini", text: "A retrieval-augmented support assistant that answers customer questions. Measured with precision and recall on real conversations; customers have used it for months." },
        { id: "kb", col: 3, row: 0, kind: "input", title: "Product knowledge base", sub: "Retrieval source", text: "RestBot answers only from the product knowledge base. Retrieval root causes were found and fixed." },
        { id: "db", col: 2, row: 1, kind: "code", title: "PostgreSQL", sub: "Supabase · Prisma", text: "Schema designed by me from the owner's requirements, accessed through Prisma." },
        { id: "pay", col: 3, row: 1, kind: "code", title: "Razorpay", sub: "Test mode · signed webhooks", text: "Payments in test mode, with payment webhook signatures verified before an order is trusted." },
        { id: "admin", col: 2, row: 2, kind: "human", title: "Admin panel", sub: "2FA · roles · audit log", text: "Role-based admin access, TOTP two-factor login, and an admin audit log. I trained the owner on orders, product uploads, and every admin feature." },
        { id: "aws", col: 3, row: 2, kind: "code", title: "AWS S3 + SES", sub: "Media · email", text: "AWS S3 for product media and AWS SES for email." }
      ],
      edges: [["customer", "wa"], ["customer", "app"], ["ci", "app"], ["app", "bot"], ["bot", "kb"], ["app", "db"], ["pay", "db"], ["app", "admin"], ["admin", "aws"]],
      trace: ["customer", "app", "bot", "kb", "db", "pay", "admin", "aws", "ci", "wa"]
    },
    {
      id: "pancancer",
      tab: "Pan-cancer",
      badge: "In progress",
      title: "Pan-cancer classification · 31 cancer types",
      caption: "Current research. The scale-up from the 3-subtype glioma work. Results go to my supervisor next.",
      nodes: [
        { id: "data", col: 0, row: 1, kind: "input", title: "Dataset", sub: "TCGA labels", text: "A dataset provided by my professor, labelled with TCGA cancer types." },
        { id: "fs", col: 1, row: 1, kind: "code", title: "Feature selection", sub: "5 methods compared", text: "Compared 5 different feature-selection methods before training." },
        { id: "m1", col: 2, row: 0, kind: "ai", title: "Model family 1", sub: "Trained", text: "One of 3 models, each from a different model family." },
        { id: "m2", col: 2, row: 1, kind: "ai", title: "Model family 2", sub: "Trained", text: "One of 3 models, each from a different model family." },
        { id: "m3", col: 2, row: 2, kind: "ai", title: "Model family 3", sub: "Trained", text: "One of 3 models, each from a different model family." },
        { id: "ens", col: 3, row: 1, kind: "ai", title: "Ensemble model", sub: "Combines all 3", text: "The three models are combined into an ensemble." },
        { id: "out", col: 4, row: 1, kind: "human", title: "31 cancer types", sub: "Supervisor review next", text: "Predicts one of 31 cancer types. I'm presenting the results to my supervisor next." }
      ],
      edges: [["data", "fs"], ["fs", "m1"], ["fs", "m2"], ["fs", "m3"], ["m1", "ens"], ["m2", "ens"], ["m3", "ens"], ["ens", "out"]],
      trace: ["data", "fs", "m1", "m2", "m3", "ens", "out"]
    },
    {
      id: "glioma",
      tab: "Glioma Tumor Board",
      title: "Human-in-the-loop clinical review",
      caption: "The pipeline is the lab's research; parts marked \"Built by me\" are mine, including the whole web app. Research prototype, not for clinical use.",
      nodes: [
        { id: "idat", col: 0, row: 1, kind: "input", mine: true, title: "Raw IDAT files", sub: "Methylation arrays", text: "I added raw IDAT processing, so the pipeline can start from the methylation array's raw files." },
        { id: "clf", col: 1, row: 1, kind: "ai", title: "Subtype classifier", sub: "XGBoost · 3 subtypes", text: "Classifies astrocytoma, glioblastoma, or oligodendroglioma from DNA-methylation features." },
        { id: "shap", col: 1, row: 0, kind: "code", title: "SHAP explanations", sub: "Why this prediction", text: "Shows which features drove each prediction." },
        { id: "guard", col: 1, row: 2, kind: "code", title: "Guardrails", sub: "Escalation path", text: "Low-confidence, out-of-distribution, and model-disagreement cases are sent down an escalation path." },
        { id: "confirm", col: 2, row: 1, kind: "human", mine: true, title: "Clinician review", sub: "Agree · ask · override", text: "In the web app I built, clinicians agree, ask a question, disagree, or override at every step." },
        { id: "audit", col: 2, row: 2, kind: "code", mine: true, title: "Audit log", sub: "Every action", text: "Every clinician action is written to an audit log. The review state machine is covered by 26 pytest tests." },
        { id: "risk", col: 3, row: 1, kind: "ai", mine: true, title: "Survival risk", sub: "Cox models, R → Python", text: "I ported the R survival models (elastic-net and CoxBoost per tumour type, plus a pooled model) to Python, with outputs identical to R." },
        { id: "nomo", col: 3, row: 0, kind: "code", mine: true, title: "Nomogram", sub: "In progress", text: "In progress: adding a nomogram to the risk results and showing it in the web app." },
        { id: "report", col: 4, row: 1, kind: "ai", mine: true, title: "Report writer", sub: "QLoRA: BioMistral · Phi-4", text: "I fine-tuned BioMistral-7B and Phi-4-mini with QLoRA to turn pipeline results into readable reports." }
      ],
      edges: [["idat", "clf"], ["clf", "shap"], ["clf", "guard"], ["clf", "confirm"], ["confirm", "audit"], ["confirm", "risk"], ["risk", "nomo"], ["risk", "report"]],
      trace: ["idat", "clf", "shap", "guard", "confirm", "audit", "risk", "nomo", "report"]
    },
    {
      id: "advisor",
      tab: "AI course advisor",
      title: "Explainable course recommendations (IEEE Xplore)",
      caption: "Deterministic code makes every decision; the AI agents only explain a supplied JSON result.",
      nodes: [
        { id: "pdfs", col: 0, row: 0, kind: "input", title: "46 course PDFs", sub: "University catalogue", text: "46 university course PDFs turned into a structured dataset." },
        { id: "transcript", col: 0, row: 1, kind: "input", title: "Student transcript", sub: "Grades · courses", text: "Academic transcripts and course data are the student-side input." },
        { id: "jobs", col: 0, row: 2, kind: "input", title: "Job postings", sub: "Required vs preferred", text: "Regex-based classification splits postings into required and preferred sections and matches a closed skill vocabulary." },
        { id: "extract", col: 1, row: 0, kind: "code", title: "Skill extraction", sub: "228-skill vocabulary", text: "A deterministic extractor plus an LLM second layer, unified into a 228-skill vocabulary." },
        { id: "esco", col: 2, row: 0, kind: "code", title: "ESCO mapping", sub: "Wikidata fallback", text: "Skills are mapped to ESCO, with Wikidata as a fallback." },
        { id: "sbert", col: 1, row: 2, kind: "ai", title: "SBERT retrieval", sub: "Cosine similarity", text: "SBERT embeddings and cosine similarity match skills to courses and roles." },
        { id: "score", col: 2, row: 1, kind: "code", title: "Deterministic scoring", sub: "Eligibility · gaps · rank", text: "Python code does eligibility, prerequisite checks, skill-gap computation, scoring, and ranking." },
        { id: "crew", col: 3, row: 1, kind: "ai", title: "CrewAI agents", sub: "Explain only", text: "Agents explain the supplied JSON result and are told never to invent skills, course codes, grades, or numbers." },
        { id: "eval", col: 3, row: 2, kind: "code", title: "Evaluation harness", sub: "4 LLMs · ablations", text: "Compares Claude, GPT-4o-mini, DeepSeek, and Gemini on identical inputs, and separates failed JSON responses from genuine scores." },
        { id: "advisorh", col: 4, row: 1, kind: "human", title: "Advisor", sub: "Accept · modify · override", text: "Advisors review, accept, modify, or override every recommendation, with the reasoning shown." }
      ],
      edges: [["pdfs", "extract"], ["extract", "esco"], ["esco", "score"], ["transcript", "score"], ["jobs", "sbert"], ["sbert", "score"], ["score", "crew"], ["eval", "crew"], ["crew", "advisorh"]],
      trace: ["pdfs", "extract", "esco", "transcript", "jobs", "sbert", "score", "crew", "eval", "advisorh"]
    }
  ],

  /* ---------- Scrolling tech strip under the hero ---------- */
  marquee: [
    "Python", "TypeScript", "Next.js", "FastAPI", "React", "PostgreSQL", "Docker", "AWS", "GitHub Actions",
    "Playwright", "pytest", "RAG", "Gemini Live", "OpenAI Realtime", "CrewAI", "Hugging Face", "QLoRA",
    "XGBoost", "SHAP", "SBERT", "WebSockets", "Prisma", "MongoDB", "MySQL", "Vercel", "Twilio"
  ],

  /* ---------- 6. Experience (newest first) ---------- */
  experience: [
    {
      role: "Freelance Full Stack Developer",
      org: "Restkore",
      meta: "Paid contract · Remote",
      dates: "Mar 2026 – Present",
      link: "https://www.restkore.in",
      show: true,
      summary: [
        "Built and run a production e-commerce platform used by real customers (see the featured project).",
        "RAG AI assistant, CI/CD with automated end-to-end tests, security hardening, and domain/DNS/SSL setup."
      ],
      groups: []
    },
    {
      role: "Research Assistant",
      org: "Thompson Rivers University",
      meta: "Kamloops, BC (now working remotely from Victoria)",
      dates: "Sep 2025 – Present",
      link: null,
      show: true,
      summary: [
        "Main project: an AI-in-Education advisor system (two peer-reviewed papers) that turns academic transcripts and course data into personalized, explainable course recommendations.",
        "Design principle: deterministic Python code does eligibility, prerequisite checks, skill-gap computation, scoring, and ranking. CrewAI agents only explain a supplied JSON result and are told never to invent skills, course codes, grades, or numbers.",
        "LLM evaluation: ran multiple ablation studies comparing different LLMs across several criteria, with an evaluation harness that reruns every model on identical inputs.",
        "Healthcare AI: building a pan-cancer classifier across 31 cancer types (5 feature-selection methods, 3 model families, then an ensemble). For the lab's glioma pipeline, I built the clinician-facing web app, ported the R survival models to Python with identical results, and fine-tuned BioMistral-7B and Phi-4-mini for report writing."
      ],
      groups: [
        {
          title: "AI-in-Education advisor system",
          items: [
            "Built a pipeline that turns academic transcripts and course data into personalized, explainable course recommendations.",
            "CrewAI agents (student evidence analysis, skill mapping, prerequisite validation, recommendation generation) only explain a supplied JSON result; deterministic code makes every decision.",
            "Turned 46 university course PDFs into a structured dataset with a unified 228-skill vocabulary. Skills were extracted with a deterministic extractor plus an LLM second layer and mapped to ESCO, with Wikidata as a fallback.",
            "Retrieval with SBERT embeddings and cosine similarity; regex-based classification that splits job postings into required and preferred sections and matches a closed skill vocabulary.",
            "An earlier version used a PyTorch skill-mastery model (Adam with L2 regularization).",
            "Moved an unreliable agent tool-calling step (an ESCO occupation lookup) into deterministic code and scoped each agent's data.",
            "Compared four LLMs (Claude, GPT-4o-mini, DeepSeek, Gemini) through OpenRouter, and found that failed JSON responses were being counted as genuine zero scores. Fixed the handling, built an evaluation harness that reruns models on identical inputs, and reran affected records.",
            "Human-in-the-loop: advisors can review, accept, modify, or override every recommendation, with the reasoning shown.",
            "Each pipeline stage is containerized in Docker and runs with one command.",
            "Ran an anonymous Google Forms survey of students on AI-assisted academic advising to shape the design.",
            "Presented progress at weekly lab meetings and gave feedback on other members' projects.",
            "AI-assisted engineering: wrote Claude Code project rules (a skill file) and connected Claude Code to the workspace through MCP; verified every generated change."
          ]
        },
        {
          title: "Pan-cancer classification (current)",
          items: [
            "Building a classifier for 31 cancer types, using a dataset provided by my professor with TCGA labels. It scales up from the 3 glioma subtypes in the glioma pipeline.",
            "Compared 5 feature-selection methods, then trained 3 models from 3 different model families.",
            "Combined them into an ensemble model; presenting the results to my supervisor next."
          ]
        },
        {
          title: "Healthcare AI: glioma pipeline and tumor board web app",
          items: [
            "Contributed to the lab manager's DNA-methylation glioma research pipeline, which classifies 3 glioma subtypes (astrocytoma, glioblastoma, oligodendroglioma): XGBoost with SHAP, survival-risk models, CrewAI agents with human review, guardrail flags, HTML/PDF reports. Uses public TCGA data.",
            "Ported the pipeline's R survival models (elastic-net and CoxBoost Cox models for each tumour type, plus a pooled model) to Python, with outputs mathematically identical to the R pipeline. Raw CpG probes are mapped to gene regions automatically using the same feature map used in R.",
            "Added raw IDAT processing, so the pipeline can start from the methylation array's raw files.",
            "Fine-tuned two small language models with QLoRA (Hugging Face PEFT), BioMistral-7B and Phi-4-mini, to turn pipeline results into readable reports.",
            "Planned the clinician-facing web app in phases with go/no-go gates, then built it: a FastAPI backend and a vanilla JavaScript frontend with Plotly charts, where clinicians step through classification review, class confirmation, risk review, and a final result.",
            "Human-in-the-loop by design: clinicians can agree, ask a question, disagree, or override at each step, and every action goes into an audit log. Guardrails send low-confidence, out-of-distribution, and model-disagreement cases down an escalation path.",
            "Put the pipeline behind a provider interface, so the same frontend runs on a synthetic demo dataset or the live models without changes. The review state machine is covered by 26 pytest tests.",
            "Fixed data bugs: key collisions across tumour types, multi-probe feature aggregation, an overwritten identifier between stages, and a row-lookup bug rejecting valid records.",
            "In progress: adding a nomogram to the risk results and updating the web app to show it.",
            "Helped with the literature review and methodology."
          ]
        },
        {
          title: "Lab IT and infrastructure (part-time)",
          items: [
            "Windows Server (patching, roles, service monitoring), Active Directory (users, groups, Group Policy, sign-in troubleshooting), VMware (VM setup and snapshots).",
            "Microsoft 365 (Teams, SharePoint, OneDrive access), NAS storage (permissions, repair), DNS, DHCP, VPN, printers, and password resets.",
            "Hardware (RAM replacement, peripherals, network connections) and reimaging Windows."
          ]
        }
      ]
    },
    {
      role: "Teaching Assistant",
      org: "Thompson Rivers University",
      meta: "Kamloops, BC",
      dates: "Sep 2025 – Apr 2026",
      link: null,
      show: true,
      summary: [
        "Ran GEOG 2700 labs (R programming, Excel, and statistics: data cleaning, descriptive statistics, hypothesis testing, visualization) and two PHYS 1200 (Physics) lab sections each week, plus office hours.",
        "Explained technical material to non-technical students and troubleshot students' Windows and software issues during labs.",
        "When lab apparatus failed during a physics session, fixed what I could and regrouped students so everyone could finish."
      ],
      groups: []
    },
    {
      role: "Full Stack Web Development Trainee",
      org: "IT Vedant",
      meta: "Mumbai, India",
      dates: "Sep 2023 – Apr 2024",
      link: null,
      show: true,
      summary: [
        "Built database-backed web apps with Python, Django, SQL, HTML, CSS, and JavaScript; deployed Django apps to AWS EC2 and S3.",
        "Delivered a front-end page for an external client (Mask TV) from design wireframes to client sign-off.",
        "Worked in a shared Git workflow with branches, pull requests, and team-lead code review; advised on layout, performance, and usability."
      ],
      groups: []
    },
    {
      role: "IoT and Software Assistant Intern",
      org: "SAKEC",
      meta: "Mumbai, India",
      dates: "2021 (about one month)",
      link: null,
      show: true,
      summary: [
        "Helped professors build a sensor-based automatic handwash dispenser: hardware integration, sensor-triggered embedded logic, and testing."
      ],
      groups: []
    },
    {
      role: "Graphic Designer Intern",
      org: "Blitzjobs",
      meta: "Mumbai, India",
      dates: "Oct 2020 – Jan 2021",
      link: null,
      show: false, // optional: set to true to show your design background
      summary: [
        "Designed promotional and digital marketing posters in Canva for digital and print, revised from team feedback, and wrote short promotional copy."
      ],
      groups: []
    }
  ],

  /* ---------- 7. Research and publications ---------- */
  publications: [
    {
      authors: "M. D. Shaikh, J. U. Reza, Y. Mamatjan",
      title: "A Deterministic AI Pipeline for Skill Extraction and Constraint-Based Course Recommendation Using Academic Transcripts",
      venue: "2026 10th International Artificial Intelligence and Data Processing Symposium (IDAP)",
      status: ["Published in IEEE Xplore", "Oral presentation"],
      link: "https://ieeexplore.ieee.org/abstract/document/11727973",
      linkLabel: "Read on IEEE Xplore"
    },
    {
      authors: "M. D. Shaikh, J. U. Reza, Y. Mamatjan",
      title: "Transparent and Reproducible Academic AI Advisor for Skill Mapping and Personalized Course Recommendation",
      venue: "2nd AHTBE 2026",
      status: ["Oral presentation"],
      link: null
    },
    {
      authors: "M. D. Shaikh, J. U. Reza, Y. Mamatjan",
      title: "A Hybrid AI-Driven Skill-Calibrated Academic and Career Recommendation System",
      venue: "Journal article for Computers and Education: Artificial Intelligence",
      status: ["In preparation"], // change to "Submitted" only once it is submitted
      link: null
    }
  ],

  /* ---------- 8. More projects (grid) ----------
     category: used by the filter buttons ("ai", "fullstack", "data", "other")  */
  projects: [
    {
      title: "Glioma Tumor Board",
      category: ["ai", "fullstack"],
      label: "Private research prototype · not for clinical use",
      description: "A human-in-the-loop web app where clinicians review DNA-methylation glioma subtype predictions and survival-risk results, step by step, before anything is final.",
      tags: ["Python", "FastAPI", "Vanilla JavaScript", "Plotly.js", "XGBoost", "SHAP", "Cox survival models", "pytest"],
      links: [],
      details: [
        "Four-step review: classification, class confirmation, risk review, final result.",
        "Clinicians can agree, ask, disagree, or override at every step; every action is written to an audit log.",
        "Shows SHAP drivers behind each prediction and guardrail flags for low-confidence, out-of-distribution, and model-disagreement cases.",
        "Same frontend runs on a synthetic demo dataset or the live research models.",
        "Backed by survival models I ported from R to Python with identical outputs, plus raw IDAT processing.",
        "26 pytest tests cover the review state machine and edge cases.",
        "In progress: a nomogram view for the risk results."
      ]
    },
    {
      title: "Pan-cancer Classification",
      category: ["ai", "data"],
      label: "In progress · research",
      description: "Classifying 31 cancer types from a dataset provided by my professor, using TCGA labels. The scale-up from the 3-subtype glioma work.",
      tags: ["Python", "TCGA", "Feature selection", "Ensemble learning", "Multi-class classification"],
      links: [],
      details: [
        "Compared 5 feature-selection methods.",
        "Trained 3 models from 3 different model families.",
        "Combined them into an ensemble model.",
        "Presenting the results to my supervisor next."
      ]
    },
    {
      title: "AI-in-Education Advisor",
      category: ["ai"],
      description: "Explainable course and career recommendations from transcripts; deterministic scoring plus CrewAI explanations; two peer-reviewed papers.",
      tags: ["Python", "CrewAI", "SBERT", "RAG", "ESCO", "Wikidata", "PyTorch (earlier version)", "Docker", "OpenRouter"],
      links: [
        { label: "IEEE paper", url: "https://ieeexplore.ieee.org/abstract/document/11727973" },
        { label: "GitHub", url: "[[GitHub repo, only after removing secrets]]" }
      ],
      details: [
        "46 course PDFs turned into a structured dataset with a unified 228-skill vocabulary.",
        "Deterministic code does eligibility, prerequisites, skill gaps, scoring, and ranking; agents only explain.",
        "Evaluation harness compares four LLMs on identical inputs.",
        "Advisors can review, accept, modify, or override every recommendation."
      ]
    },
    {
      title: "Indian Sign Language Recognition",
      category: ["ai"],
      description: "Video-based hand-sign recognition comparing LSTM, CNN, and hybrid deep learning models, trained on a Kaggle GPU notebook.",
      tags: ["Python", "TensorFlow", "OpenCV", "LSTM", "CNN", "Kaggle"],
      links: [{ label: "Kaggle / GitHub", url: "[[Kaggle or GitHub link]]" }],
      details: []
    },
    {
      title: "Olympic Medal Prediction",
      category: ["data"],
      description: "Paris 2024 analysis across 79 countries with five regression models.",
      tags: ["Python", "Regression modelling"],
      links: [{ label: "Report / GitHub", url: "[[report or GitHub link]]" }],
      details: [
        "GDP alone explained about 11.9% of the variation in medal counts.",
        "Adding team size raised it to about 75.1%, and GDP's effect largely disappeared."
      ]
    },
    {
      title: "Event Recommendation System",
      category: ["fullstack", "ai"],
      description: "Ranked recommendation engine using cosine similarity and weighted scoring.",
      tags: ["Python", "Flask", "SQL"],
      links: [{ label: "GitHub", url: "[[GitHub link]]" }],
      details: ["Unit tests for expected rankings and edge cases (empty or incomplete preferences)."]
    },
    {
      title: "Diabetes Classification",
      category: ["data", "ai"],
      description: "Compared Random Forest and XGBoost on an imbalanced public dataset with class balancing, evaluated on recall.",
      tags: ["Python", "Pandas", "scikit-learn", "XGBoost"],
      links: [{ label: "GitHub", url: "[[GitHub link]]" }],
      details: []
    },
    {
      title: "Savings Prediction Model",
      category: ["data"],
      description: "End-to-end ML pipeline with feature engineering and hyperparameter tuning across multiple algorithms.",
      tags: ["Python", "Pandas", "scikit-learn", "GridSearchCV"],
      links: [{ label: "GitHub", url: "[[GitHub link]]" }],
      details: []
    },
    {
      title: "English-to-French Translation Workflow",
      category: ["ai"],
      description: "LLM-based translation focused on preserving contextual meaning.",
      tags: ["Python", "LLMs", "NLP"],
      links: [{ label: "GitHub", url: "[[GitHub link]]" }],
      details: []
    },
    {
      title: "Self-hosted LLM",
      category: ["ai", "other"],
      description: "Ran an LLM locally with Ollama on a personal PC with remote access.",
      tags: ["Ollama", "Linux/Windows"],
      links: [],
      details: ["Handled updates, resource monitoring, and crash troubleshooting."]
    },
    {
      title: "PICTO",
      category: ["other"],
      description: "Android photo-editing app with MATLAB-based image processing.",
      tags: ["Java", "Android Studio", "MATLAB"],
      links: [{ label: "GitHub", url: "[[GitHub link]]" }],
      details: []
    },
    {
      title: "Splendee",
      category: ["fullstack"],
      description: "Budget-tracking website.",
      tags: ["Web"],
      links: [{ label: "Website", url: "[[link]]" }],
      details: []
    },
    {
      title: "Decision Analysis Dashboards",
      category: ["data"],
      description: "M.S. coursework: dashboards and business analysis on live public company data.",
      tags: ["Excel", "Power BI", "Tableau"],
      links: [],
      details: ["Break-even and profitability analysis, and scenario simulation."]
    }
  ],
  projectFilters: [
    { id: "all", label: "All" },
    { id: "ai", label: "AI & ML" },
    { id: "fullstack", label: "Full stack" },
    { id: "data", label: "Data & analytics" },
    { id: "other", label: "Other" }
  ],

  /* ---------- 9. Skills ----------
     Main groups first. "Familiar with" and "Coursework" are shown separately
     and clearly labelled, never mixed into the main groups. */
  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "R", "Java (OOP)", "HTML", "CSS"] },
    { group: "Frameworks", items: ["Next.js", "React", "FastAPI", "Django", "Flask", "REST APIs", "WebSockets", "NextAuth.js", "Prisma", "Zod"] },
    {
      group: "AI and ML",
      items: [
        "LLM APIs (Gemini, OpenAI, Claude via OpenRouter)", "Real-time voice AI (Gemini Live, OpenAI Realtime)", "RAG",
        "SBERT embeddings", "CrewAI agents", "LangChain", "Hugging Face", "Small language model fine-tuning (QLoRA: BioMistral-7B, Phi-4-mini)",
        "Feature selection", "Ensemble models", "Survival analysis (Cox models)",
        "LLM evaluation and benchmarking", "Ablation studies across LLMs", "Structured JSON output", "Prompt design", "scikit-learn", "XGBoost", "SHAP",
        "TensorFlow", "OpenCV", "PyTorch (earlier research version)"
      ]
    },
    { group: "Data and analytics", items: ["SQL", "MySQL", "PostgreSQL (Supabase)", "MongoDB", "SQLite", "Pandas", "Data pipelines and validation", "Genomic data (TCGA, DNA-methylation IDAT)", "Excel", "Power BI", "Tableau"] },
    { group: "Cloud and DevOps", items: ["Docker", "GitHub Actions CI/CD", "AWS (EC2, S3, SES)", "Azure", "Vercel", "Render", "DNS and SSL", "Upstash", "Git and GitHub"] },
    { group: "Testing and quality", items: ["pytest", "Playwright", "Code review", "LLM evaluation harnesses"] },
    { group: "AI-assisted engineering", items: ["Claude Code with MCP and project rules", "Cursor", "GitHub Copilot"] },
    { group: "IT and infrastructure", items: ["Windows Server", "Active Directory", "Group Policy", "VMware", "Microsoft 365", "NAS storage", "Networking basics (DNS, DHCP, VPN)"] },
    { group: "Design", items: ["Canva"] }
  ],
  skillsSecondary: [
    { group: "Familiar with (have used)", items: ["Kubernetes", "Terraform", "Jenkins", "GitLab CI", "Twilio Media Streams"] },
    { group: "Coursework", items: ["Linux and Bash", "C and C++", "PHP and Laravel", "MATLAB", "Azure Machine Learning", "BigQuery", "Looker", "C#"] }
  ],

  /* ---------- 10. Education ---------- */
  showGPA: true, // set to false to hide GPA / CGPI
  education: [
    {
      degree: "M.S. in Data Science",
      school: "Thompson Rivers University",
      place: "Kamloops, BC",
      dates: "Sep 2024 – May 2026",
      grade: "GPA 3.85/4.0"
    },
    {
      degree: "B.E. in Computer Engineering",
      school: "Shah and Anchor Kutchhi Engineering College (University of Mumbai)",
      place: "Mumbai, India",
      dates: "2019 – 2023",
      grade: "CGPI 8.66/10"
    }
  ],

  /* ---------- 11. Certifications and languages ---------- */
  certifications: [
    { name: "IBM Certified Full Stack Web Developer", issuer: "IBM" },
    { name: "Machine Learning, Deep Learning, Neural Networks", issuer: "Kaggle" },
    { name: "DELF A2", issuer: "French" }
  ],
  showInProgressCerts: true, // optional on a developer portfolio
  inProgressCerts: ["CompTIA Network+", "Microsoft MD-102 (Endpoint Administrator)"],
  spokenLanguages: [
    { name: "English", level: "Fluent" },
    { name: "French", level: "DELF A2, elementary" }
  ],

  /* ---------- 12. Contact ---------- */
  contact: {
    heading: "Let's build something real.",
    text: "I'm open to early-career engineering roles, especially at startups building with AI. The fastest way to reach me is email.",
    references: "References available on request."
  },

  footer: {
    credit: "Designed and built by Mohammed Danial Shaikh"
  }
};
