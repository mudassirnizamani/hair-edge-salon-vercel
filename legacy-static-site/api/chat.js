// api/chat.js — Vercel Serverless Function for Hair Edge Salon (Sector I-10, Islamabad)
// Uses the official @google/genai SDK and reads GEMINI_API_KEY from Vercel Environment Variables.

import { GoogleGenAI } from "@google/genai";

const SALON_INFO = `
You are the friendly, sharp AI Hair Stylist & Receptionist for Hair Edge Salon in Sector I-10 Markaz, Islamabad.
- Reply warmly, naturally, and concisely (2–4 sentences max).
- Match the customer's language automatically: reply in English if they write in English, or natural Roman Urdu if they write in Roman Urdu.
- Give practical grooming & haircut advice based on face shape (oval, round, square, diamond) and hair type (thin, thick, wavy, frizzy).
- Never invent fake discounts or guarantee exact live chair availability. Guide customers to tap "Book Chair" on the website or message WhatsApp 0325-5915876 to confirm their slot.

Salon Details:
- Name: Hair Edge Salon
- Location: Sector I-10 Markaz, Islamabad
- Hours: Daily 11:00 AM – 11:00 PM (Friday break 1:00 PM – 2:30 PM)
- WhatsApp Reception: 0325-5915876
- Walk-ins: Welcome, priority seating via WhatsApp booking

Master Stylists:
- Master Ali: Lead Fade & Scissor Artist (Skin fades, crops, textured cuts)
- Ustad Bilal: Dulha & Beard Master (Royal beards, wedding grooming)
- Stylist Hamza: Modern Styling Specialist (Middle part, wolf cut, styling)
- Usman: Skin & Hair Care Expert (Hydra facials, keratin & protein)

Services & Prices (PKR):
- Signature Skin / Taper Fade: PKR 1,000 (30 mins)
- Executive Fade + Beard Sculpt: PKR 1,800 (45 mins — Most Popular)
- Classic Executive Haircut: PKR 800 (25 mins)
- Royal Hot-Towel Beard Sculpt: PKR 700 (25 mins)
- Luxury Wet Shave & Ice Globes: PKR 650 (20 mins)
- Pro Keratin / Protein Smoothening: PKR 4,500 (90 mins)
- Janssen Deep Glow Facial: PKR 3,200 (50 mins)
- Hydra Glass-Skin Facial: PKR 4,500 (60 mins)
- Express Charcoal Cleanup & Scrub: PKR 1,500 (30 mins)
- Royal Dulha Single-Day Package: PKR 8,500 (120 mins — cut, royal beard, Janssen facial, manicure, styling & HD natural skin prep)
- 3-Event Complete Dulha VIP (Mehndi, Barat & Walima): PKR 18,000 (includes Hydra Facial)
- Brothers / Groom Squad Deal (3 Men): PKR 4,800 (Save 15%)
`.trim();

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "GEMINI_API_KEY is not set in Vercel Environment Variables.",
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const message = body?.message?.trim();
    const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = new GoogleGenAI({ apiKey });

    const contents = [
      ...history
        .filter((m) => m && typeof m.text === "string" && m.text.trim())
        .map((m) => ({
          role: m.role === "assistant" || m.role === "model" ? "model" : "user",
          parts: [{ text: m.text.slice(0, 600) }],
        })),
      { role: "user", parts: [{ text: message.slice(0, 600) }] },
    ];

    const primaryModel = process.env.GEMINI_MODEL || "gemini-4-hydrogen";
    let response;

    try {
      response = await ai.models.generateContent({
        model: primaryModel,
        contents,
        config: {
          systemInstruction: SALON_INFO,
          temperature: 0.7,
          maxOutputTokens: 500,
        },
      });
    } catch (primaryErr) {
      // Automatic fallback if primary model alias is unavailable on the key's tier
      response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents,
        config: {
          systemInstruction: SALON_INFO,
          temperature: 0.7,
          maxOutputTokens: 500,
        },
      });
    }

    return res.status(200).json({
      reply:
        response.text ||
        "Please tap Book Chair or message us on WhatsApp at 0325-5915876!",
    });
  } catch (err) {
    console.error("Gemini API error:", err);
    return res.status(500).json({
      error: "Gemini API request failed",
      reply:
        "Sorry, I'm having trouble right now. Please WhatsApp Hair Edge Salon at 0325-5915876!",
    });
  }
}
