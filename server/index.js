import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import hospitals from "./data/hospitals.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ─── API Routes ──────────────────────────────────────────────

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Get all filter options (cities, procedures, budget ranges)
app.get("/api/filters", (req, res) => {
  const cities = [...new Set(hospitals.map((h) => h.city))].sort();
  const procedures = [
    ...new Set(hospitals.flatMap((h) => h.procedures.map((p) => p.name))),
  ].sort();
  const specialties = [
    ...new Set(hospitals.flatMap((h) => h.specialties)),
  ].sort();

  res.json({
    cities,
    procedures,
    specialties,
    budgetRanges: [
      { label: "Under ₹2 Lakh", min: 0, max: 200000 },
      { label: "₹2L – ₹5L", min: 200000, max: 500000 },
      { label: "₹5L – ₹10L", min: 500000, max: 1000000 },
      { label: "₹10L – ₹25L", min: 1000000, max: 2500000 },
      { label: "Above ₹25L", min: 2500000, max: Infinity },
    ],
  });
});

// Search hospitals with filters
app.get("/api/hospitals", (req, res) => {
  const { city, procedure, budgetMin, budgetMax, specialty, sort, q } = req.query;

  let results = hospitals.map((hospital) => {
    // Filter procedures by budget if specified
    let matchingProcedures = hospital.procedures;

    if (procedure) {
      matchingProcedures = matchingProcedures.filter((p) =>
        p.name.toLowerCase().includes(procedure.toLowerCase())
      );
    }

    if (budgetMin || budgetMax) {
      const min = Number(budgetMin) || 0;
      const max = Number(budgetMax) || Infinity;
      matchingProcedures = matchingProcedures.filter(
        (p) => p.cost >= min && p.cost <= max
      );
    }

    return { ...hospital, matchingProcedures };
  });

  // Filter by city
  if (city) {
    results = results.filter(
      (h) => h.city.toLowerCase() === city.toLowerCase()
    );
  }

  // Filter by specialty
  if (specialty) {
    results = results.filter((h) =>
      h.specialties.some((s) =>
        s.toLowerCase().includes(specialty.toLowerCase())
      )
    );
  }

  // Filter by search query
  if (q) {
    const query = q.toLowerCase();
    results = results.filter(
      (h) =>
        h.name.toLowerCase().includes(query) ||
        h.city.toLowerCase().includes(query) ||
        h.description.toLowerCase().includes(query) ||
        h.specialties.some((s) => s.toLowerCase().includes(query))
    );
  }

  // Only include hospitals with matching procedures (if procedure/budget filter active)
  if (procedure || budgetMin || budgetMax) {
    results = results.filter((h) => h.matchingProcedures.length > 0);
  }

  // Sort
  if (sort === "price_asc") {
    results.sort((a, b) => {
      const aMin = Math.min(...a.matchingProcedures.map((p) => p.cost)) || 0;
      const bMin = Math.min(...b.matchingProcedures.map((p) => p.cost)) || 0;
      return aMin - bMin;
    });
  } else if (sort === "price_desc") {
    results.sort((a, b) => {
      const aMax = Math.max(...a.matchingProcedures.map((p) => p.cost)) || 0;
      const bMax = Math.max(...b.matchingProcedures.map((p) => p.cost)) || 0;
      return bMax - aMax;
    });
  } else if (sort === "rating") {
    results.sort((a, b) => b.rating - a.rating);
  } else if (sort === "reviews") {
    results.sort((a, b) => b.reviewCount - a.reviewCount);
  } else if (sort === "success_rate") {
    results.sort((a, b) => (b.successRate || 0) - (a.successRate || 0));
  }

  res.json({
    total: results.length,
    hospitals: results,
  });
});

// Get single hospital detail
app.get("/api/hospitals/:id", (req, res) => {
  const hospital = hospitals.find((h) => h.id === Number(req.params.id));
  if (!hospital) {
    return res.status(404).json({ error: "Hospital not found" });
  }
  res.json(hospital);
});

// ─── AI Assistant ──────────────────────────────────────────────

app.post("/api/assistant", async (req, res) => {
  const { question, hospitals: contextHospitals, history, currency = "INR" } = req.body;

  const SYSTEM_PROMPT = `You are a helpful medical travel assistant for Rogvedic. A patient is searching for treatment in India. Answer their questions based on the hospital results provided. Be concise, friendly, and honest.

Guidelines:
- Use the hospital data provided to give specific, accurate answers
- The user has specifically requested prices in ${currency}. When quoting costs from the context, strictly convert and format the numbers appropriately for ${currency} (Assume base context prices are in INR, use 1 USD = 83.5 INR if conversion is needed).
- Mention hospital names, cities, ratings, and success rates when relevant
- If asked about something not in the data, say so honestly
- Keep responses under 200 words unless more detail is needed
- Use bullet points for comparisons
- Be empathetic — these are patients making important health decisions`;

  // Re-run dotenv to ensure we have the absolute latest from .env if running nodemon
  dotenv.config();

  const apiKey = process.env.XAI_API_KEY;

  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Question is required" });
  }

  if (!apiKey) {
    return res.status(503).json({
      error: "AI assistant is not configured. Please set XAI_API_KEY in server/.env",
    });
  }

  // Detect if user provided a Groq key (gsk_) instead of xAI (Grok) key
  const isGroq = apiKey.startsWith("gsk_");
  const baseURL = isGroq ? "https://api.groq.com/openai/v1" : "https://api.x.ai/v1";
  const aiModel = isGroq ? "llama-3.3-70b-versatile" : "grok-2-latest"; // Fallback to llama3 if using groq

  const openai = new OpenAI({
    apiKey: apiKey,
    baseURL: baseURL,
  });

  try {
    // Build hospital context
    let hospitalContext = "No hospital results available.";
    if (contextHospitals && contextHospitals.length > 0) {
      hospitalContext = contextHospitals
        .map((h) => {
          const procs = (h.matchingProcedures || h.procedures || [])
            .map((p) => `  - ${p.name}: ₹${(p.cost / 100000).toFixed(1)}L (${p.duration}, ${p.successRate || "N/A"}% success)`)
            .join("\n");
          return `🏥 ${h.name} | ${h.city} | Rating: ${h.rating}/5 | Success Rate: ${h.successRate || "N/A"}% | ${h.beds} beds | Est. ${h.yearEstablished}\n  Accreditation: ${h.accreditation?.join(", ")}\n  Specialties: ${h.specialties?.join(", ")}\n  Procedures:\n${procs}`;
        })
        .join("\n\n");
    }

    const userMessage = `CURRENT SEARCH RESULTS (${contextHospitals?.length || 0} hospitals):\n${hospitalContext}\n\nPATIENT QUESTION: ${question}`;

    // Build conversation history for multi-turn (OpenAI format)
    const chatHistory = (history || []).map((msg) => ({
      role: msg.role === "assistant" ? "assistant" : "user",
      content: msg.content,
    }));

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...chatHistory,
      { role: "user", content: userMessage }
    ];

    const result = await openai.chat.completions.create({
      model: aiModel,
      messages: messages,
    });

    const text = result.choices[0].message.content;

    res.json({ answer: text });
  } catch (err) {
    console.error("Grok API error:", err.message);
    if (err.message && err.message.includes("429")) {
      return res.status(429).json({
        error: "Grok API rate limit exceeded. Please wait a minute and try again.",
      });
    }
    res.status(500).json({
      error: "Failed to get response from AI assistant. Please try again.",
    });
  }
});

// ─── Start Server ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🏥 Rogvedic API running at http://localhost:${PORT}`);
});
