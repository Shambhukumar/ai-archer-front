// app/api/news/all/route.ts
import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import NewsRecord from '@/lib/models/NewsRecord';

// 1. THIS IS THE FIX: Tells Vercel to NEVER cache this API route. 
// It will run the database query fresh every single time.
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectToDatabase();
    
    // Note: Vercel servers run in UTC time. 
    const today = new Date().toLocaleDateString('en-CA');
    const allRecords = await NewsRecord.find({ date: today });

    if (!allRecords || allRecords.length === 0) {
      return NextResponse.json({ error: 'No data found. Run /api/sync-database first.' }, { status: 404 });
    }

    const combinedData: any = {};
    allRecords.forEach(record => { 
      combinedData[record.category] = record.data; 
    });

    return NextResponse.json(combinedData);
  } catch (error) {
    console.error('Error fetching all news', error);
    return NextResponse.json({ error: 'Error fetching all news' }, { status: 500 });
  }
}