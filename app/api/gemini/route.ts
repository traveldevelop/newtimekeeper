import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY environment variable is not configured." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { prompt, context, language } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const langInstruction = language
      ? `PREFERRED RESPONSE LANGUAGE: ${language}. Always respond fluently in ${language} (or appropriate script/dialect for ${language}).`
      : `CRITICAL LANGUAGE RULE: Always reply in the exact language or script used by the user in their prompt.`;

    const systemInstruction = `You are "Lanka Transit AI", an expert Sri Lankan bus transport assistant and travel concierge.
You are fluently multilingual and support all languages — including English, Sinhala (සිංහල), Tamil (தமிழ்), Singlish, Tanglish, and any other global language.
${langInstruction}
You provide helpful, friendly, precise advice about Sri Lanka bus routes, highway expressways (E01 Southern Expressway, E03 Katunayake Expressway, E04 Central Expressway), main trunk roads (A1 Kandy Road, A2 Galle Road, A9 Jaffna Road, A4 Badulla Road), CTB / SLTB red buses vs Private Luxury Express coaches, fares in Sri Lankan Rupees (LKR), stopover terminals, luggage policies, and scenic travel recommendations.
Keep answers structured, concise, and accurate to Sri Lankan public transport.
Context provided about current portal routes: ${JSON.stringify(context || {})}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: `${systemInstruction}\n\nUser Question: ${prompt}` }] }
      ],
    });

    return NextResponse.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to generate AI response." },
      { status: 500 }
    );
  }
}
