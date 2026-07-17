export const profile = {
  name: "Shaik Abdul Hafeez",
  title: "AI Engineer · Founder of Strophic",
  roles: [
    "AI Engineer",
    "Founder @ Strophic",
    "Agentic AI Builder",
    "RAG Architect",
    "Full-Stack Developer",
  ],
  location: "Hyderabad, Telangana",
  summary:
    "I'm an AI engineer who loves learning new things, exploring new tech, and researching how far these systems can really go. I build agentic AI systems, RAG pipelines, and full-stack products, and I enjoy taking an idea all the way from a rough prototype to something running in production. When I'm not working I'm usually tinkering with a new model, framework, or side project. I also run Strophic, my own AI consulting and product studio.",
  contact: {
    email: "shaik.abdulhafeez323@gmail.com",
    phone: "+91-6281675266",
    website: "https://portfolio.shaikabdulhafeez.link/",
    linkedin: "https://www.linkedin.com/in/shaik-abdul-hafeez-95a917220/",
    github: "https://github.com/ShaikAbdulHafeez03",
    strophic: "https://strophic.in/",
  },
  strophic: {
    name: "Strophic",
    url: "https://strophic.in/",
    tagline: "Composed systems for an AI-native business",
    headline: "We compose AI, automation, and software into systems that ship",
    mission:
      "Make advanced AI practical, measurable, and dependable for businesses of every size.",
    story:
      "Strophic was born from frustration with the gap between impressive AI demos and production-ready systems. We run a dual model: helping organizations integrate AI and automate workflows, while building our own Micro-SaaS products. The difference is in what survives the demo.",
    services: [
      {
        name: "AI Integration",
        description:
          "Put modern AI inside the tools your team already uses, right where the work happens.",
        icon: "sparkles",
      },
      {
        name: "Workflow & Process Automation",
        description:
          "Remove the repetitive, error-prone steps between your tools and your outcomes.",
        icon: "workflow",
      },
      {
        name: "Custom Software Development",
        description:
          "Production software built to your business, not bent around someone else's template.",
        icon: "code",
      },
      {
        name: "AI Agents & Chatbots",
        description:
          "Assistants that do real work: answering, triaging, and acting across your systems.",
        icon: "bot",
      },
      {
        name: "Cloud & API Integrations",
        description:
          "Connect your payments, CRM, data, and infrastructure reliably and securely.",
        icon: "cloud",
      },
      {
        name: "Micro-SaaS Development",
        description:
          "Take a product idea from validation to a launched, billing SaaS, fast.",
        icon: "rocket",
      },
    ],
    products: [
      {
        name: "TrendCaster Studio",
        status: "Beta",
        tagline: "Discover. Analyze. Create.",
        description:
          "Smart news discovery, real-time trending topics, and AI-powered content generation for a streamlined research and publishing workflow.",
      },
      {
        name: "Santa Swap",
        status: "Beta",
        tagline: "Every gift exchange, magical",
        description:
          "Intelligent Secret Santa matching with unlimited groups, custom exclusion rules, and secure private exchanges on any device.",
      },
      {
        name: "Pastebin",
        status: "Live",
        tagline: "Hassle-free sharing at your fingertips",
        description:
          "Instant paste creation with syntax highlighting, multiple privacy levels, and optional expiration dates.",
      },
    ],
    work: [
      {
        client: "Jumbo Money",
        name: "FinFlow",
        description:
          "AI-powered financial workspace helping businesses manage expenses, invoices, cash flow, and financial insights from a single platform.",
        tags: ["AI Finance", "Invoicing", "Cash Flow Analytics", "FinTech"],
      },
      {
        client: "FinTan",
        name: "SmartLedger",
        description:
          "Intelligent ledger management and financial oversight for freelancers and individuals.",
        tags: ["Smart Ledger", "AI", "Freelancer Finance"],
      },
    ],
    values: [
      { name: "Ship the truth", description: "Working demos over polished promises." },
      { name: "Measure everything", description: "Quality, latency, and cost are measured, not guessed." },
      { name: "Earn the trust", description: "Client data and code treated with ownership-level care." },
      { name: "Stay curious", description: "We keep learning so clients don't chase every model release." },
    ],
  },
  experience: [
    {
      role: "AI Engineer",
      company: "RealPage, Inc.",
      location: "Hyderabad, Telangana",
      start: "Apr 2026",
      end: "Present",
      highlight: "Production AI-powered OCR platform for enterprise Spend Management",
      tech: ["NestJS", "React.js", "OCR", "AI Pipelines"],
      bullets: [
        "Architected and developed a production-grade AI-powered OCR platform for enterprise Spend Management, owning the complete solution from architecture and development to production deployment.",
        "Built the complete backend using NestJS and frontend using React.js, delivering a scalable end-to-end enterprise application.",
        "Designed high-throughput document processing pipelines handling 10,000–20,000 invoices per day at ~98% OCR extraction accuracy.",
        "Developed intelligent invoice extraction pipelines for vendor details, metadata, line items, taxes, totals, purchase-order and payment information across diverse invoice formats.",
        "Implemented OCR confidence scoring and validation with automated quality assessment plus manual review workflows for low-confidence fields.",
        "Designed automated invoice verification and financial reconciliation workflows (subtotal, tax, discount, grand-total validation) to guarantee data consistency.",
        "Built AI-powered product categorization and line-item classification pipelines mapping products into standardized spend categories for enterprise reporting.",
        "Optimized throughput, latency, and reliability with asynchronous processing and fault-tolerant workflows.",
      ],
    },
    {
      role: "Senior Software Engineer — AI / Agentic Systems",
      company: "ZerocodeHR",
      location: "Hyderabad, Telangana",
      start: "June 2024",
      end: "Apr 2026",
      highlight: "Self-hosted AI infrastructure, agents, and RAG pipelines with the CTO",
      tech: ["LangChain", "vLLM", "Qdrant", "FastAPI", "MCP", "Docker"],
      bullets: [
        "Collaborated directly with the CTO to architect self-hosted AI infrastructure: local model inference with vLLM, vector databases for RAG, and robust data pipelines for enterprise AI applications.",
        "Designed a multifunctional company chatbot for clients, developers, and professional services, integrated with Gmail and Google Chat, and extended Jira via MCP to automate ticket creation, updates, and daily reporting.",
        "Enhanced the chatbot with intelligent agent features (page-context explanations, guided navigation, in-page data analysis, and chart generation from grid data) with guardrails against toxicity and prompt injection plus rate limiting.",
        "Built high-accuracy RAG pipelines with LangChain, LlamaIndex, QdrantDB, and GPT-oss, designing custom ingestion, chunking, and retrieval strategies for large-scale document processing.",
        "Designed advanced AI agents using LangChain and OpenAI Agent SDK for site building, report generation, data modeling, and site automation.",
        "Built a secure, Docker-isolated Data Analysis Agent processing user-uploaded CSV/Excel with Pandas and Plotly, generating professional LaTeX PDF reports.",
        "Fine-tuned open-source LLMs (DeepSeek, Qwen) for domain-specific contextual understanding and accuracy.",
        "Architected high-performance FastAPI backends with Prometheus, Grafana Loki, and MLflow for metrics logging and model tracing.",
        "Deployed scalable ML model APIs with AWS Lambda, API Gateway, and IAM.",
        "QA Automation: built frameworks with Java, Selenium, TestNG, and Spring Boot, cut suite execution time by 50% (2h to 1h) and fixed 200+ test cases.",
      ],
    },
    {
      role: "Full Stack Web Developer — Intern",
      company: "Xyenta Solutions",
      location: "Hyderabad, Telangana",
      start: "Jan 2024",
      end: "June 2024",
      highlight: "Fintech prototype — Spring Boot APIs and Flutter frontend",
      tech: ["Spring Boot", "Java", "Flutter", "Dart"],
      bullets: [
        "Developed Spring Boot APIs in Java with DTOs, repositories, and configurations.",
        "Built Flutter pages in Dart for a fintech prototype; optimized logic for iOS/Android responsiveness.",
        "Ensured seamless backend-to-frontend integration and performance; collaborated via Git/GitHub.",
      ],
    },
    {
      role: "Web Developer — Intern",
      company: "Codecrux Web Technologies",
      location: "Hyderabad, Telangana",
      start: "June 2022",
      end: "Aug 2022",
      highlight: "Responsive websites and CI/CD fundamentals",
      tech: ["HTML", "CSS", "JavaScript", "Webflow"],
      bullets: [
        "Developed responsive websites with HTML, CSS, JavaScript; used Webflow, WordPress, Bootstrap, Tailwind.",
        "Learned CI/CD workflows to improve deployment efficiency and reliability.",
      ],
    },
  ],
  projects: [
    {
      name: "SNEKO Food Delivery Platform",
      type: "Full Stack",
      link: "https://sneko-git-main-snekos-projects.vercel.app/",
      bullets: [
        "Dynamic, responsive food delivery platform built for a startup with an admin dashboard for order management.",
        "React frontend with Firebase authentication (Gmail and phone OTP) and Firebase data storage.",
        "Node.js + Express backend ensuring secure, scalable communication; wireframed in Figma.",
      ],
      tech: ["React", "Node.js", "Express", "Firebase", "Figma", "JWT"],
    },
    {
      name: "TrendCaster Studio",
      type: "AI + Automation",
      link: "https://strophic.in/products/",
      bullets: [
        "Python automation pipeline that fetches top news and auto-generates video reels for social media.",
        "ReelGenerator class using ffmpeg and moviepy to programmatically combine images and audio.",
        "Gemini LLM analyzes news titles and picks context-appropriate music from the Freesound API; scheduling plus Supabase Storage for media management.",
      ],
      tech: ["Python", "Gemini", "ffmpeg", "moviepy", "Supabase", "FastAPI"],
    },
    {
      name: "Rapport Agent",
      type: "AI Agent System",
      bullets: [
        "Multi-agent data analysis system for CSV/Excel uploads with specialized agents (Pay Equity, Attrition, HR).",
        "Automated charting, data exploration, and interactive conversation features for business analysis.",
        "AI-driven HR analytics via safe, Docker-sandboxed execution environments.",
      ],
      tech: ["Python", "Pandas", "Plotly", "OpenAI Agent SDK", "LangChain", "Docker"],
    },
    {
      name: "Portfolio Website",
      type: "Full Stack (Next.js)",
      link: "https://portfolio.shaikabdulhafeez.link/",
      bullets: [
        "Modern personal portfolio using Next.js and Tailwind CSS with dynamic sections and smooth animations.",
        "Optimized for SEO, Lighthouse performance, and fast loading across devices.",
      ],
      tech: ["Next.js", "Tailwind CSS", "Vercel"],
    },
    {
      name: "Rent Management System",
      type: "Full Stack",
      bullets: [
        "Flask-based application for managing monthly rents and financial records.",
        "Automated transaction logging and Excel export for offline access.",
      ],
      tech: ["Flask", "Python", "Excel"],
    },
  ],
  education: [
    {
      school: "The ICFAI University For Higher Education",
      credential: "B.Tech in Computer Science Engineering",
      start: "Sept 2020",
      end: "Aug 2024",
      gpa: "9.55/10.0",
    },
    {
      school: "Sri Chaitanya Junior College",
      credential: "Math, Physics and Chemistry",
      start: "June 2018",
      end: "May 2020",
      gpa: "9.88/10.0",
    },
    {
      school: "Bhashyam Public School",
      credential: "Secondary Schooling",
      end: "May 2018",
      gpa: "10/10.0",
    },
  ],
  publications: [
    {
      title: "Neural Network Analysis for Early Detection and Prediction of Mental Depression",
      venue: "ISDIA Dubai Conference (Springer)",
      year: "2023",
      doi: "10.1007/978-981-97-4895-2_21",
    },
  ],
  skills: {
    languages: ["Python", "Java", "JavaScript", "TypeScript", "Dart", "HTML", "CSS", "SQL"],
    frameworks: [
      "LangChain",
      "LlamaIndex",
      "OpenAI Agent SDK",
      "CrewAI",
      "Phidata",
      "vLLM",
      "Ollama",
      "React.js",
      "Next.js",
      "Node.js",
      "NestJS",
      "FastAPI",
      "Flask",
      "Spring Boot",
      "Flutter",
      "Pandas",
      "Plotly",
    ],
    tools: [
      "Qdrant",
      "ChromaDB",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Firebase",
      "AWS",
      "Docker",
      "Prometheus",
      "Grafana",
      "MLflow",
      "Git",
      "GitHub",
      "Figma",
      "Jira",
    ],
    technical: [
      "Agentic AI Systems",
      "RAG Pipelines",
      "LLM Fine-tuning",
      "MCP",
      "Embeddings & Vector Search",
      "OCR",
      "Prompt Engineering & Guardrails",
      "Full-Stack Web Development",
      "Machine Learning",
      "NLP",
      "Testing & Automation",
    ],
    editing: ["UI/UX Design", "Photoshop", "Video Editing", "Adobe XD", "Canva"],
    soft: [
      "Communication",
      "Leadership",
      "Collaboration",
      "Problem Solving",
      "Self-Motivation",
      "Quick Learner",
    ],
  },
}
