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
          const link = article.l || ''; // 1. Grab the URL from your database
          
          if (headline) {
            // 2. Append the URL to the string we feed to Gemini
            aiText += `[${siteKey}] (${category}) ${headline} - ${desc} | URL: ${link}\n`;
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
    
    // Timezone fix for India (keeps "today" accurate)
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
    
    // Grab today's news
    const allRecords = await NewsRecord.find({ date: today });

    if (!allRecords || allRecords.length === 0) {
      return NextResponse.json({ error: 'The news database is currently empty for today.' }, { status: 503 });
    }

    // Minify the data (now includes URLs)
    const minifiedText = minifyNewsForAI(allRecords);

    // Send to Gemini
    // 3. Send to Gemini
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-preview', 
      contents: `Here is today's compiled news data: \n\n${minifiedText}\n\nUser Question: ${question}`,
      config: {
        systemInstruction: `You are an expert news assistant for 'The Archer'. Answer the user's question clearly and concisely using ONLY the provided news data. 

At the end of your response, you MUST include a reference section citing the exact articles you used. Format it beautifully using this exact Markdown structure:

---
**📰 Related Sources:**
* **[Publisher]** - [*Article Headline*](URL)

If the answer cannot be found in the provided data, politely inform them that you do not have that information in today's news cycle.`
      }
    });

    return NextResponse.json({ answer: response.text });

  } catch (error) {
    console.error('AI Chat Error:', error);
    return NextResponse.json({ error: 'Error generating AI response.' }, { status: 500 });
  }
}