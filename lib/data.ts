export const experiences = [
    {
        role: "Founder & Software Engineer",
        company: "ForoushYar",
        timeframe: "2021 – Present",
        focus: "AI-driven sales automation",
        summary:
            "Designed AI-driven workflows that helped Iranian SMBs ship conversational intelligence faster.",
        highlights: [
            "Built LLM systems using OpenAI for messaging, intent detection, and recommendations.",
            "Architected FastAPI + Redis + RabbitMQ + PostgreSQL micro-workflow platform.",
            "Layered Elasticsearch + Kibana for fresh analytics and Grafana dashboards for KPIs."
        ],
    },
    {
        role: "Backend Developer (Django)",
        company: "Part Software Group",
        timeframe: "2019 – 2021",
        focus: "Shabab cloud computing platform",
        summary:
            "Led backend initiatives for the next-generation cloud offering with programmable resiliency.",
        highlights: [
            "Implemented a Pay-As-You-Go metering system powered by Redis.",
            "Automated deployments and quality checks through GitLab CI/CD pipelines."
        ],
    },
    {
        role: "Python Backend Developer (Odoo)",
        company: "Amoot",
        timeframe: "2018 – 2019",
        focus: "Celery + PostgreSQL + Docker",
        summary: "Scaled SaaS-grade Odoo deployments with queue-based workflows.",
        highlights: [
            "Migrated heavy workloads onto containerized Celery clusters.",
            "Optimized PostgreSQL schemas and tuned Docker orchestration for high availability."
        ],
    },
];

export const projects = [
    {
        name: "IntelliFlow",
        description:
            "Human-in-the-loop automation suite that routes leads through AI triage, scoring, and personalized outreach.",
        status: "Production",
        tags: ["FastAPI", "Redis", "LLMs", "Automation"],
        link: "https://example.com/intliflow", // TODO: replace with real link
    },
    {
        name: "Pulse Ops",
        description:
            "Operational observability dashboards for mission critical pipelines with custom alerting on KPIs.",
        status: "Active",
        tags: ["Grafana", "Kibana", "Elasticsearch"],
        link: "https://example.com/pulse-ops", // TODO: replace with real link
    },
    {
        name: "Quantum Query",
        description:
            "Research & tooling around quantum-inspired models for strategic optimization during university studies.",
        status: "Experimental",
        tags: ["Qiskit", "Python", "Research"],
        link: "", // TODO: add portfolio link or repo
    },
];

export const skills = [
    {
        category: "Languages",
        items: ["Python", "TypeScript", "SQL", "Shell Scripting"],
    },
    {
        category: "Infrastructure",
        items: ["FastAPI", "Django", "Docker", "Redis", "RabbitMQ", "PostgreSQL", "Elasticsearch"],
    },
    {
        category: "AI & LLM",
        items: ["OpenAI", "LangChain", "Fine-tuning", "Prompt Engineering", "Conversational Intelligence"],
    },
    {
        category: "DevOps",
        items: ["GitLab CI/CD", "Grafana", "Kubernetes (basic)", "Monitoring & Alerting"],
    },
];

export const contactHighlights = [
    "Currently collaborating with remote teams across Europe and beyond.",
    "Interested in building reliable, data-driven AI products.",
    "Available for advisory, fractional leadership, and deep implementation work."
];
