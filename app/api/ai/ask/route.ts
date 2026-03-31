// app/api/ai/ask/route.ts
import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import NewsRecord from '@/lib/models/NewsRecord';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Minify Function
function minifyNewsForAI(allRecords: any[]) {
  let aiText = "DAILY NEWS CONTEXT:\n\n";

  allRecords.forEach(record => {
    const category = record.category;
    if (!record.data) return;

    Object.entries(record.data).forEach(([siteKey, siteData]: [string, any]) => {
      if (siteData.all && siteData.all.length > 0) {
        siteData.all.forEach((article: any) => {
          const headline = article.h || '';
          const desc = article.d || '';
          if (headline) {
            aiText += `[${siteKey}] (${category}) ${headline} - ${desc}\n`;
          }
        });
      }
    });
  });

  return aiText;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { question } = body;

    if (!question) {
      return NextResponse.json({ error: 'Please provide a question.' }, { status: 400 });
    }

    await connectToDatabase();
    const today = new Date().toLocaleDateString('en-CA');
    
    // 1. Grab today's news
    const allRecords = await NewsRecord.find({ date: today });

    if (!allRecords || allRecords.length === 0) {
      return NextResponse.json({ error: 'The news database is currently empty for today.' }, { status: 503 });
    }

    // 2. Minify the data
    const minifiedText = minifyNewsForAI(allRecords);

    // 3. Send to Gemini
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-preview', 
      contents: `Here is today's compiled news data: \n\n${minifiedText}\n\nUser Question: ${question}`,
      config: {
        systemInstruction: "You are an expert news assistant. Answer the user's question clearly and concisely using ONLY the provided news data. If the answer cannot be found in the provided data, politely inform them that you do not have that information in today's news cycle."
      }
    });

    return NextResponse.json({ answer: response.text });

  } catch (error) {
    console.error('AI Chat Error:', error);
    return NextResponse.json({ error: 'Error generating AI response.' }, { status: 500 });
  }
}