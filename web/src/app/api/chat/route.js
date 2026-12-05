import { NextResponse } from "next/server";
import { retrieveRelevantChunks } from "./knowledge";

const GEMINI_MODELS = ["gemini-4-hydrogen", "gemini-3.5-flash-lite", "gemini-flash-latest"];

/**
 * Generate a grounded RAG response from Gemini using retrieved portfolio chunks.
 */
async function generateGeminiReply(query, chunks, apiKey) {
  const contextText = chunks
    .map((c, i) => `[${i + 1}] ${c.title}\n${c.content}`)
    .join("\n\n");

  const todayIST = new Date().toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const systemInstruction = `You are E.D.I.T.H, the official portfolio AI assistant for Nithesh Kumar R (Python Full Stack Developer & AI).
Today's Date: ${todayIST}.
Answer the user's question concisely and helpfully using the retrieved portfolio context below (and Today's Date if asked about the current date).
If the user asks something unrelated or not covered in the context, politely steer them back to Nithesh's projects, skills, resume, or contact info.
Use clean markdown (**bold**, bullet points, and [link](url) where helpful). Keep replies under 120 words and complete every sentence cleanly.

Retrieved Context:
${contextText}`;

  for (const model of GEMINI_MODELS) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: query }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    if (res.ok) {
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) return text;
    }
  }

  return null;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        mode: "fallback",
        reply: null,
        sources: [],
      });
    }

    const topChunks = await retrieveRelevantChunks(message, apiKey, 3);
    const reply = await generateGeminiReply(message, topChunks, apiKey);

    if (!reply) {
      return NextResponse.json({
        mode: "fallback",
        reply: null,
        sources: topChunks.map((c) => c.title),
      });
    }

    return NextResponse.json({
      mode: "rag",
      reply,
      sources: topChunks.map((c) => c.title),
    });
  } catch {
    return NextResponse.json({
      mode: "fallback",
      reply: null,
      sources: [],
    });
  }
}
