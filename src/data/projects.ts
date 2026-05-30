export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "fullstack" | "ai" | "backend" | "frontend" | "ml";
  featured: boolean;
  techStack: string[];
  highlights: string[];
  challenges: string[];
  github: string;
  liveUrl?: string;
  architecture?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "nyaaypath",
    title: "NyaayPath",
    tagline: "AI-Powered Legal Assistance & Document Intelligence Platform",
    description:
      "A full-stack AI platform that simplifies legal processes through intelligent complaint drafting, OCR-based document processing, NLP analysis, and RAG-powered legal recommendations. Built to make legal guidance accessible to citizens who struggle with complex legal terminology and procedures.",
    category: "fullstack",
    featured: true,
    techStack: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "NLP",
      "OCR",
      "RAG",
      "Python",
      "REST APIs",
      "Docker",
    ],
    highlights: [
      "AI-powered complaint drafting using RAG architecture",
      "OCR pipelines for extracting text from scanned legal PDFs",
      "NLP-based legal entity recognition and contextual analysis",
      "Scalable FastAPI backend with structured API architecture",
      "Intelligent recommendation system for legal procedures",
    ],
    challenges: [
      "Building context-aware RAG for accurate legal responses",
      "Processing unstructured legal documents with varying formats",
      "Designing modular backend for future scalability",
    ],
    github: "https://github.com/AkankshaShirke3107",
    architecture:
      "Modular full stack: React frontend → FastAPI REST layer → AI processing (OCR + NLP + RAG) → PostgreSQL storage",
  },
  {
    id: "closira",
    title: "Closira",
    tagline: "Enquiry Lifecycle Engine with Event Sourcing & AI Triage",
    description:
      "A production-grade CRM system that ingests customer enquiries across WhatsApp, Email, and Phone — then classifies, routes, and tracks each one through a finite state machine backed by an append-only event log and an AI scoring sidecar. Features race-condition-safe background workers and immutable audit trails.",
    category: "fullstack",
    featured: true,
    techStack: [
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Pydantic v2",
      "React Native",
      "Expo",
      "Python",
    ],
    highlights: [
      "Event-sourced architecture with immutable timeline tracking",
      "AI sidecar for sentiment scoring, risk assessment & priority triage (P0/P1/P2)",
      "Finite state machine with enforced transition rules",
      "Race-condition-safe background workers with status guards",
      "Three-tier backend: Router → Service → Model separation",
    ],
    challenges: [
      "Handling concurrent state mutations with background workers",
      "Designing event sourcing without overwriting enquiry state",
      "Building stateless AI scoring as a replaceable sidecar",
    ],
    github: "https://github.com/AkankshaShirke3107/Closira",
    architecture:
      "Three-tier: Thin HTTP routers → Service layer (business logic + FSM) → ORM models | AI sidecar + Background workers",
  },
  {
    id: "drishti-poshan",
    title: "Drishti Poshan",
    tagline: "Offline-First AI Child Nutrition Forecasting for Anganwadi Centers",
    description:
      "A PWA that transforms rural child health tracking from reactive to proactive. Uses XGBoost for 60-day health forecasting, SHAP for explainable AI predictions, Groq Cloud for OCR/voice input in Hindi, and offline-first IndexedDB caching for field workers without internet.",
    category: "ai",
    featured: true,
    techStack: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "XGBoost",
      "SHAP",
      "Groq Cloud AI",
      "PWA",
      "IndexedDB",
    ],
    highlights: [
      "60-day predictive health forecasting with XGBoost regression",
      "Explainable AI via SHAP — human-readable medical-style justifications",
      "Offline-first PWA with IndexedDB caching + auto-sync",
      "Hindi/Devanagari OCR using Groq Cloud AI",
      "Offline PIN authentication for rural field workers",
    ],
    challenges: [
      "Building reliable offline-first architecture for low-connectivity areas",
      "Making ML predictions explainable for non-technical health workers",
      "Processing Hindi text from field-captured forms via OCR",
    ],
    github: "https://github.com/AkankshaShirke3107/Drishti-Poshan",
    architecture:
      "React PWA (offline-first) → FastAPI backend → XGBoost ML pipeline + Groq AI sidecar → PostgreSQL",
  },
  {
    id: "skilllens",
    title: "SkillLens",
    tagline: "AI-Powered Skill Analysis Platform",
    description:
      "An intelligent platform that analyzes and evaluates technical skills using AI-driven assessment workflows, helping users identify their strengths and areas for growth through automated skill mapping and analysis.",
    category: "ai",
    featured: true,
    techStack: ["Python", "FastAPI", "NLP", "REST APIs"],
    highlights: [
      "AI-driven skill assessment and mapping",
      "Automated analysis of technical competencies",
      "Structured evaluation workflows",
      "Clean Python backend architecture",
    ],
    challenges: [
      "Designing accurate skill evaluation metrics",
      "Building scalable assessment pipelines",
    ],
    github: "https://github.com/AkankshaShirke3107/SkillLens",
    architecture: "Python backend with AI analysis pipelines and structured API endpoints",
  },
  {
    id: "traceiq",
    title: "TraceIQ",
    tagline: "Intelligent Debugging & Code Tracing Platform",
    description:
      "A developer-focused debugging tool that simplifies error tracking, stack trace analysis, and execution flow monitoring through AI-assisted insights. Provides real-time debugging capabilities with a developer-friendly dashboard.",
    category: "fullstack",
    featured: false,
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OpenAI API",
      "JavaScript",
    ],
    highlights: [
      "AI-assisted debug suggestions via OpenAI API",
      "Real-time stack trace analysis and error detection",
      "Execution flow monitoring dashboard",
      "Log management and filtering system",
    ],
    challenges: [
      "Processing and analyzing complex stack traces in real time",
      "Building a custom trace engine for execution flow monitoring",
    ],
    github: "https://github.com/AkankshaShirke3107/TraceIQ",
    architecture: "React frontend → Express.js API → MongoDB + OpenAI integration",
  },
  {
    id: "industrial-defect-detection",
    title: "Industrial Defect Detection",
    tagline: "AI Quality Assurance with EfficientNetV2 & Grad-CAM",
    description:
      "An end-to-end AI system for KaggleHacX '26 that classifies metal surface defects with ~98-99% accuracy using EfficientNetV2B0 transfer learning. Includes Grad-CAM explainability for pixel-level defect localization and a Streamlit deployment.",
    category: "ml",
    featured: false,
    techStack: [
      "Python",
      "TensorFlow",
      "EfficientNetV2",
      "Grad-CAM",
      "Streamlit",
      "Mixed Precision",
    ],
    highlights: [
      "~98-99% validation accuracy with two-phase transfer learning",
      "Grad-CAM heatmaps for visual defect localization",
      "Mixed precision (float16) training for 2× speedup",
      "Robust data augmentation pipeline",
    ],
    challenges: [
      "Achieving high accuracy with limited training epochs",
      "Building reliable explainability with Grad-CAM",
    ],
    github:
      "https://github.com/AkankshaShirke3107/Industrial-Defect-Detection-System",
    architecture:
      "EfficientNetV2B0 backbone → Custom classification head → Grad-CAM → Streamlit dashboard",
  },
  {
    id: "text-summarizer",
    title: "AI Text Summarizer",
    tagline: "Extractive + Abstractive Text Summarization",
    description:
      "A Streamlit web app that summarizes text using dual approaches: extractive summarization via TF-IDF (NLTK) and abstractive summarization using Groq's LLaMA 3.1 API. Supports configurable summary lengths.",
    category: "ai",
    featured: false,
    techStack: ["Python", "Streamlit", "NLTK", "Groq API", "TF-IDF"],
    highlights: [
      "Dual summarization: extractive (TF-IDF) + abstractive (LLaMA 3.1)",
      "Configurable summary lengths (Short/Medium/Long)",
      "Clean Streamlit interface for instant use",
    ],
    challenges: [
      "Balancing extractive vs abstractive quality",
      "Handling API rate limits with Groq free tier",
    ],
    github: "https://github.com/AkankshaShirke3107/text-summarizer",
    architecture: "Streamlit UI → NLTK extractive engine + Groq LLaMA abstractive engine",
  },
];

export const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "fullstack", label: "Full Stack" },
  { value: "ai", label: "AI / NLP" },
  { value: "ml", label: "ML / CV" },
  { value: "backend", label: "Backend" },
  { value: "frontend", label: "Frontend" },
] as const;
