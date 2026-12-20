/**
 * Portfolio RAG Knowledge Base & Vector Retrieval Helpers.
 * Keeps all Nithesh Kumar R portfolio facts structured into focused chunks
 * for embedding-based cosine similarity + keyword fallback retrieval.
 */

export const PORTFOLIO_CHUNKS = [
  {
    id: "profile-overview",
    title: "Profile, Role & Objective",
    keywords: ["nithesh", "who", "role", "developer", "python", "ai", "mca", "location", "india", "bio", "about", "objective"],
    content:
      "Nithesh Kumar R is a Python Full Stack Developer & AI Integrator based in India. Objective: Leverage skills in web development and problem-solving to contribute to innovative projects while continuously enhancing technical expertise. Currently working as Full Stack Developer at Runchable (AMSOL IT) (2026 – Ongoing).",
  },
  {
    id: "work-experience-certifications",
    title: "Work Experience & Certifications",
    keywords: ["experience", "work", "company", "runchable", "amsol", "job", "certification", "certifications", "accord", "course", "ongoing"],
    content:
      "Work Experience: Full Stack Developer at Runchable (AMSOL IT), 2026 – Ongoing. Certifications: Completed Full Stack Development Course at Accord Info Matrix. Actively open to Python Full Stack Developer, Full Stack Engineer, and AI Web Developer roles.",
  },
  {
    id: "education-qualification",
    title: "Education & Qualifications (MCA & BCA)",
    keywords: ["education", "qualification", "degree", "mca", "bca", "college", "paavai", "avs", "percentage", "marks", "study", "2025", "2023"],
    content:
      "Qualifications: 1) Completed MCA (Master of Computer Applications) at Paavai College of Engineering in 2025 with 74%. 2) Completed BCA (Bachelor of Computer Applications) at AVS College of Arts and Science in 2023 with 71%.",
  },
  {
    id: "technical-skills",
    title: "Technical Skills & Core Concepts",
    keywords: ["skill", "skills", "stack", "tech", "python", "react", "next", "nextjs", "javascript", "typescript", "node", "express", "mongodb", "mysql", "tailwind", "bootstrap", "vite", "oops", "gsap"],
    content:
      "Technical Skills: Programming Languages: Python, JavaScript (ES6+), TypeScript. Frontend: HTML5, CSS3, Bootstrap, Next.js 16, React.js, Tailwind CSS, Vite, Framer Motion, Three.js, GSAP. Backend: Python, Node.js, Express.js, RESTful APIs. Databases: MySQL, MongoDB Atlas. Tools: Git, GitHub, Visual Studio Code, Vercel, Postman, WordPress. Core Foundations: Data Types, Functions, Logical Programming, File Handling Operations, and OOPs Concepts.",
  },
  {
    id: "project-nexio-hub",
    title: "Featured Portfolio Project: Nexio Hub",
    keywords: ["project", "projects", "nexio", "nexio-hub", "ai tools", "bookmarks", "assets", "work", "showcase"],
    content:
      "Nexio Hub is Nithesh's flagship full-stack project — a central bookmarks, AI tools, and creative assets hub for modern creators, designers, and developers. Features curated AI & design directory, dynamic category filtering, search tags, and real-time bookmarks. Stack: Next.js, React, Tailwind CSS, Node.js, MongoDB, Vercel. Live Demo: https://nexio-hub.vercel.app/ | GitHub: https://github.com/Nithesh612/Nexio",
  },
  {
    id: "project-friday-rag",
    title: "Featured Portfolio Project: F.R.I.D.A.Y (RAG AI Assistant)",
    keywords: ["project", "projects", "friday", "rag", "document", "pdf", "chatbot", "langchain", "chromadb", "fastapi", "gemini", "ai"],
    content:
      "F.R.I.D.A.Y is Nithesh's 2nd featured project — a multi-mode Retrieval-Augmented Generation (RAG) AI document assistant. Users can upload .pdf, .docx, .xlsx, and .csv files indexed into ChromaDB with Gemini embeddings (gemini-embedding-001) and chat using Auto, Research, or Reason modes with multi-model Gemini switching and fallback handling. Stack: Python, FastAPI, LangChain, ChromaDB, Google Gemini, Pandas, Render. Live Demo: https://rag-42e0.onrender.com/ | GitHub: https://github.com/Nithesh612/RAG",
  },
  {
    id: "resume-projects",
    title: "Resume Projects (Car Rental & Book Management) & Portfolio",
    keywords: ["car", "rental", "book", "crud", "mysql", "python", "portfolio", "projects"],
    content:
      "Additional Projects from Nithesh's Resume: 1) Car Rental Management System — Python-based CRUD application with MySQL backend and frontend integration. 2) Book Management System — Full-stack CRUD app using Next.js, React, Node.js, Express.js, MySQL, and Bootstrap. 3) Interactive 3D Portfolio (https://nithesh-kumar.vercel.app/) built with Next.js 16, Three.js, GSAP, Lenis, and Gemini RAG AI.",
  },
  {
    id: "contact-resume",
    title: "Contact Details, GitHub & Resume PDF",
    keywords: ["contact", "phone", "mobile", "number", "email", "gmail", "github", "resume", "cv", "pdf", "hire", "reach"],
    content:
      "Contact Nithesh Kumar R: Phone: +91 9360606184 | Email: nitheshkumar1206@gmail.com | GitHub: https://github.com/Nithesh612 | Portfolio: https://nithesh-kumar.vercel.app/ | Resume PDF (Google Drive): https://drive.google.com/file/d/1wkgIywp-z_TPEPwze_JESzmaIT42MoV6/view?usp=sharing",
  },
];

// In-memory cache of chunk embeddings across warm serverless invocations
let cachedChunkEmbeddings = null;

/**
 * Compute cosine similarity between two equal-length numeric vectors.
 */
export function cosineSimilarity(vecA, vecB) {
  if (!Array.isArray(vecA) || !Array.isArray(vecB) || vecA.length !== vecB.length) {
    return 0;
  }
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

/**
 * Call Gemini gemini-embedding-001 for a single text string.
 */
async function embedText(text, apiKey) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "models/gemini-embedding-001",
          content: { parts: [{ text }] },
        }),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data?.embedding?.values || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Keyword overlap fallback scorer when embeddings are unavailable.
 */
function keywordScore(query, chunk) {
  const q = query.toLowerCase();
  const tokens = q.split(/[^a-z0-9]+/).filter((t) => t.length > 1);
  let score = 0;
  for (const kw of chunk.keywords) {
    if (q.includes(kw)) score += 3;
  }
  const lowerContent = `${chunk.title} ${chunk.content}`.toLowerCase();
  for (const token of tokens) {
    if (lowerContent.includes(token)) score += 1;
  }
  return score;
}

/**
 * Retrieve top-K relevant portfolio chunks using Gemini embeddings (with keyword fallback).
 */
export async function retrieveRelevantChunks(query, apiKey, topK = 3) {
  if (apiKey) {
    try {
      if (!cachedChunkEmbeddings) {
        const vectors = await Promise.all(
          PORTFOLIO_CHUNKS.map((chunk) => embedText(`${chunk.title}: ${chunk.content}`, apiKey))
        );
        if (vectors.every((v) => Array.isArray(v) && v.length > 0)) {
          cachedChunkEmbeddings = vectors;
        }
      }

      if (cachedChunkEmbeddings) {
        const queryVector = await embedText(query, apiKey);
        if (queryVector) {
          return PORTFOLIO_CHUNKS.map((chunk, idx) => ({
            ...chunk,
            score: cosineSimilarity(queryVector, cachedChunkEmbeddings[idx]),
          }))
            .sort((a, b) => b.score - a.score)
            .slice(0, topK);
        }
      }
    } catch {
      // Fall through to keyword scoring
    }
  }

  return PORTFOLIO_CHUNKS.map((chunk) => ({
    ...chunk,
    score: keywordScore(query, chunk),
  }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
