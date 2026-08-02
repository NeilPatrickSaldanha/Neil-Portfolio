const projects = [
  {
    id: 7,
    title: "AI Inbound Lead Triage, Enrichment & Routing Engine",
    tagline: "Automatically finds, scores, and routes your best sales leads while you sleep.",
    description: "An end-to-end lead triage system that pulls new leads from Salesforce, enriches them with Apollo.io, and scores each one 0 to 100 (HOT, WARM, or COLD) against an ideal customer profile using OpenAI. AI-drafted outreach gets a human check in Slack before any HOT lead gets written back to Salesforce as a task, and every decision gets logged to a tamper-evident AWS S3 audit trail.",
    technologies: ["n8n", "OpenAI GPT-4o-mini", "Salesforce API (OAuth2)", "Apollo.io API", "Slack API", "AWS S3", "Google Sheets"],
    image: "/images/projects/InboundLeadTriage.png",
    githubLink: "https://github.com/NeilPatrickSaldanha/Inbound-Lead-Triage",
    liveLink: null,
    category: "AI Automation"
  },
  {
    id: 8,
    title: "HITL Invoice Processing System",
    tagline: "Reads incoming invoices, checks them against purchase orders, and flags anything off.",
    description: "A human-in-the-loop invoice workflow that watches Gmail for incoming invoices, pulls the data out with OpenAI's PDF parsing, and checks it against purchase orders in Google Sheets. Duplicate detection, fuzzy vendor matching, and amount-tolerance checks all feed into a confidence score, and anything uncertain gets routed to Slack for human approval with a 24-hour timeout.",
    technologies: ["n8n Workflow SDK", "Gmail API", "OpenAI (PDF Extraction)", "Google Sheets", "Slack API"],
    image: "/images/projects/HITL.png",
    githubLink: "https://github.com/NeilPatrickSaldanha/HITL-Invoice-Processing",
    liveLink: null,
    category: "AI Automation"
  },
  {
    id: 9,
    title: "RAG Pipeline for Document Q&A",
    tagline: "Lets you ask questions about a pile of documents and get real answers back.",
    description: "A production-grade RAG pipeline for construction-industry document Q&A, built in Python with FastAPI and LangChain. Documents get chunked, embedded with OpenAI, and stored in Supabase, then answered through a hybrid retrieval pipeline with query rewriting and GPT-4o generation, plus a prompt-injection scanner to keep uploaded files safe. Ships with a React and TypeScript frontend, deployed live on Vercel.",
    technologies: ["Python", "FastAPI", "LangChain", "OpenAI (Embeddings + GPT-4o)", "Supabase", "React", "TypeScript"],
    image: "/images/projects/RAG.png",
    githubLink: "https://github.com/NeilPatrickSaldanha/flynn-rag",
    liveLink: "https://flynn-rag.vercel.app",
    category: "AI Automation"
  },
  {
    id: 10,
    title: "Order-to-Cash (O2C) Automation Suite",
    tagline: "Simulates an entire company's order-to-payment process, running itself end to end.",
    description: "A personal challenge project that simulates an enterprise-scale Order-to-Cash cycle across five connected n8n workflows: order intake with credit checks and invoicing, AI-generated payment reminders, Stripe payment reconciliation, customer onboarding, and purchase order generation. It ties together Google Sheets, Gmail, Slack, and GPT-4, and I tested it end-to-end against about 1,000 rows of mock data as a portfolio simulation, not a live enterprise deployment.",
    technologies: ["n8n", "Google Sheets", "Gmail API", "Slack API", "Stripe API", "OpenAI GPT-4", "PDF.co"],
    image: "/images/projects/o2c-workflows.png",
    githubLink: "https://github.com/NeilPatrickSaldanha/siemens-o2c-automation",
    liveLink: null,
    category: "AI Automation"
  },
  {
    id: 1,
    title: "LinkedIn Content Analyzer",
    tagline: "Tells you how well your LinkedIn post will do before you hit publish.",
    description: "An AI-powered tool that analyzes your LinkedIn posts before you publish them. It scores engagement potential, suggests better hashtags, recommends optimal posting times, and gives you clear, actionable feedback instead of generic tips. The whole thing runs on an n8n automation workflow that talks to OpenAI behind the scenes, and it's live on this site as a working demo you can actually try.",
    technologies: ["n8n Automation", "OpenAI API", "React", "AI Analysis", "Webhook Integration", "Real-time Processing"],
    image: "/images/projects/linkedin-analyzer.png",
    githubLink: null,
    liveLink: "/linkedin-analyzer",
    featured: true,
    category: "AI Automation",
    isInternal: true // This indicates it's an internal page, not external
  },
  {
    id: 2,
    title: "AI Chatbot Assistant",
    tagline: "A chatbot that actually answers questions about my work instead of just deflecting.",
    description: "A chatbot that answers questions about my automation work, technical skills, and project portfolio in real time. It runs on an n8n workflow connected to an AI model, so it actually understands what you're asking instead of matching keywords, and you can chat with it right from this site using the widget in the corner.",
    technologies: ["n8n Workflow", "AI Integration", "Real-time Chat", "Webhook API", "Natural Language Processing"],
    image: "/images/projects/ai-chatbot.png",
    githubLink: null,
    liveLink: "chatbot-demo",
    featured: false,
    category: "AI Automation",
    isChatbot: true // This indicates it should trigger the chatbot
  },
  {
    id: 3,
    title: "Speed Typing Test",
    tagline: "Tests how fast and accurately you can type, with instant feedback.",
    description: "A typing speed test that tracks your words per minute and accuracy as you type, with real-time feedback so you can see exactly where you're slowing down or making mistakes. It has multiple difficulty levels to choose from, and I built the whole thing with vanilla JavaScript, HTML, and CSS on top of a React shell.",
    technologies: ["JavaScript", "HTML", "CSS", "React"],
    image: "/images/projects/speedtyping.jpg",
    githubLink: "https://github.com/NeilPatrickSaldanha/SpeedTypingTest",
    liveLink: "https://67d8e215cb9aee85d819179c--bright-tarsier-1d1a15.netlify.app/",
    category: "Web Apps"
  },
  {
    id: 4,
    title: "Weather Forecast App",
    tagline: "Shows you the weather with actual visuals instead of a boring list of numbers.",
    description: "A weather app that pulls real-time data and shows it with animated conditions instead of a plain forecast list. It has city search with autocomplete suggestions, current weather plus a 5-day forecast, and a responsive layout that works just as well on mobile as it does on desktop.",
    technologies: ["JavaScript", "React", "CSS", "API Integration"],
    image: "/images/projects/weatherforecast.jpg",
    githubLink: "https://github.com/NeilPatrickSaldanha/WeatherforecastProj",
    liveLink: "https://67df44c419cc590008597afd--willowy-duckanoo-c1c9f5.netlify.app/",
    category: "Web Apps"
  },
  {
    id: 5,
    title: "Sanskrit Word Match Game",
    tagline: "A memory-style game that teaches Sanskrit vocabulary as you play.",
    description: "An interactive game built during my internship at Samskrita Bharti to help people learn Sanskrit vocabulary. It has multiple difficulty levels, a timer to keep things challenging, and a progress tracking system that gives real-time feedback as you play, so you can actually see yourself improving.",
    technologies: ["JavaScript", "HTML", "CSS", "JSON"],
    image: "/images/projects/trilingual-word-match.jpg",
    githubLink: "https://github.com/NeilPatrickSaldanha/SansWordMatch",
    liveLink: "https://67d8a32b98132f2bec59640a--lively-muffin-dda167.netlify.app/",
    category: "Games"
  },
  {
    id: 6,
    title: "Sanskrit Word Search Game",
    tagline: "A word search puzzle that's different every single time you play it.",
    description: "A Sanskrit word search game, also built during my internship at Samskrita Bharti, that generates a randomized letter grid every time you play so it's never the same puzzle twice. It validates your input in real time and supports multiple languages, and it works cleanly across both desktop and mobile.",
    technologies: ["JavaScript", "HTML", "CSS"],
    image: "/images/projects/trilingual-word-search.jpg",
    githubLink: "https://github.com/NeilPatrickSaldanha/SanskritWordSearch",
    liveLink: "https://67d8a51998eb043132147aab--stupendous-croquembouche-3330df.netlify.app/",
    category: "Games"
  }
];

export default projects;
