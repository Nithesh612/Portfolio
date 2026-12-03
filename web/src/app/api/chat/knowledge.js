/**
 * Portfolio RAG Knowledge Base & Vector Retrieval Helpers.
 * Keeps all Nithesh Kumar R portfolio facts structured into focused chunks
 * for embedding-based cosine similarity + keyword fallback retrieval.
 */

export const PORTFOLIO_CHUNKS = [
  {
    id: "profile-overview",
    title: "Profile & Role",
    keywords: ["nithesh", "who", "role", "developer", "python", "ai", "mca", "location", "india", "bio", "about"],
    content:
      "Nithesh Kumar R is a Python Full Stack Developer & AI Integrator based in India with a Master of Computer Applications (MCA) degree. He specializes in building scalable, responsive, and performance-driven web applications using Python, Next.js, React, Node.js, modern databases, and AI workflows.",
  },
  {
    id: "technical-skills",
    title: "Technical Skills & Stack",
    keywords: ["skill", "skills", "stack", "tech", "python", "react", "next", "nextjs", "javascript", "typescript", "node", "mongodb", "mysql", "tailwind", "gsap", "framer"],
    content:
      "Core Technical Skills: Programming in Python, JavaScript (ES6+), TypeScript. Frontend with React.js, Next.js 16, HTML5, CSS3, Tailwind CSS, Bootstrap, Framer Motion, Three.js, and GSAP. Backend & APIs with Python, Node.js, Express.js, REST APIs. Databases: MongoDB, MySQL. Developer Tools: Git, GitHub, Vercel, VS Code, Postman, WordPress.",
  },
  {
    id: "project-nexio-hub",
    title: "Featured Project: Nexio Hub",
    keywords: ["project", "projects", "nexio", "nexio-hub", "ai tools", "bookmarks", "assets", "work", "showcase"],
    content:
      "Nexio Hub is Nithesh's featured full-stack project — a central bookmarks, AI tools, and creative assets hub for modern creators, designers, and developers. It features a curated AI & design directory, dynamic category filtering, search tags, and real-time bookmarks. Tech stack: Next.js, React, Tailwind CSS, Node.js, MongoDB, deployed on Vercel. Live Demo: https://nexio-hub.vercel.app/ | GitHub: https://github.com/Nithesh612/Nexio",
  },
  {
    id: "project-portfolio",
    title: "Interactive 3D Portfolio Website",
    keywords: ["portfolio", "website", "3d", "lenis", "gsap", "chatbot", "rag", "seo"],
    content:
      "Nithesh's Interactive Portfolio Website (https://nithesh-kumar.vercel.app/) is built with Next.js 16, React 19, Three.js, GSAP, Lenis smooth scrolling, Framer Motion, and Tailwind CSS, featuring a custom AI assistant, SEO/AEO/GEO optimization, and responsive dark UI.",
  },
  {
    id: "education-experience",
    title: "Education & Capabilities",
    keywords: ["education", "degree", "mca", "college", "study", "experience", "services", "hire", "job", "freelance"],
    content:
      "Education: Master of Computer Applications (MCA) with a strong foundation in Computer Science, Software Engineering, Data Structures, and Modern Web Architectures. Services & Availability: Full Stack Web Apps, Python & AI Integration, Interactive Frontend & 3D UI, and Performance/SEO optimization. Actively available for Python Full Stack Developer, Full Stack Engineer, AI Web Developer, and freelance opportunities.",
  },
  {
    id: "contact-resume",
    title: "Contact, GitHub & Resume",
    keywords: ["contact", "email", "gmail", "github", "resume", "cv", "pdf", "hire", "reach", "link"],
    content:
      "Contact Nithesh Kumar R: Email at nitheshkumar1206@gmail.com, GitHub at https://github.com/Nithesh612, Portfolio at https://nithesh-kumar.vercel.app/. Resume PDF (View/Download): https://drive.google.com/file/d/1wkgIywp-z_TPEPwze_JESzmaIT42MoV6/view?usp=sharing",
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
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "models/gemini-embedding-001",
        content: { parts: [{ text }] },
      }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  return data?.embedding?.values || null;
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
