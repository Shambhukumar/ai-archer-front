import * as cheerio from 'cheerio';
import { NextRequest, NextResponse } from 'next/server';

// --- Types & Interfaces ---

export type ContentBlock = 
  | { type: 'text'; content: string }
  | { type: 'image'; src: string; alt: string };

export interface ScrapedArticleData {
  title: string;
  content: ContentBlock[]; // ✅ CHANGED: Unified array for ordered content
}

export type ApiResponse = 
  | { success: true; data: ScrapedArticleData }
  | { success: false; error: string };

// --- API Route ---

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  const targetUrl = request.nextUrl.searchParams.get('url');

  if (!targetUrl) {
    return NextResponse.json(
      { success: false, error: 'Please provide a URL parameter (e.g., ?url=https://...)' }, 
      { status: 400 }
    );
  }

  try {
    const urlObj = new URL(targetUrl);
    const baseUrl = urlObj.origin;

    const workerUrl = `https://article-fetcher.karansingh71124.workers.dev?url=${encodeURIComponent(targetUrl)}&secret=i_am_the_secret_20090215064`;
    console.log(`Fetching through Cloudflare Worker: ${workerUrl}`);
    
    const response = await fetch(workerUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
      },
      cache: 'no-store' 
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Extract Title
    const title = $('h1[data-testid="headline"]').first().text().trim() || 
                  $('h1').first().text().trim() || 
                  $('title').text().trim();

    const boilerplatePatterns = [
      /^Advertisement$/i,
      /^Supported by$/i,
      /Thank you for your patience while we verify access/i,
      /^Already a subscriber\?/i,
      /^Want all of The Times\?/i,
      /^Subscribe\.$/i,
      /^Log in\.$/i,
      /^End of Article$/i, 
      /Follow Us On Social Media/i
    ];

    const junkImagePatterns = [
      /data:image/i,              
      /placeholder/i,             
      /blank\.(gif|png|jpg)/i,    
      /spinner/i,                 
      /default/i                  
    ];

    // ✅ CHANGED: Initialize a single unified array and tracking sets
    const contentBlocks: ContentBlock[] = [];
    const seenImages = new Set<string>(); // Faster duplicate checking

    // ✅ CHANGED: Combined selector for both Text AND Images
    const combinedSelector = `
      section[name="articleBody"] p, 
      .StoryBodyCompanionColumn p, 
      article p, 
      .wysiwyg--all-content p, 
      .wysiwyg p,
      article figure img, 
      picture img, 
      .leadmedia img, 
      div[data-articlebody="1"] img, 
      .article-featured-image img, 
      figure img
    `;

    // Loop through everything in exact DOM order
    $(combinedSelector).each((_, el) => {
      const tagName = el.tagName.toLowerCase();

      // Handle Text
      if (tagName === 'p') {
        const text = $(el).text().trim();
        if (text && !boilerplatePatterns.some(pattern => pattern.test(text))) {
          contentBlocks.push({ type: 'text', content: text });
        }
      } 
      
      // Handle Images
      else if (tagName === 'img') {
        let src = $(el).attr('data-src') || 
                  $(el).attr('src') || 
                  $(el).attr('srcset')?.split(',')[0].split(' ')[0]; 
                  
        const alt = $(el).attr('alt') || '';
        
        if (src) {
          if (src.startsWith('//')) {
            src = `${urlObj.protocol}${src}`;
          } else if (src.startsWith('/')) {
            src = `${baseUrl}${src}`;
          }
          
          const isJunkImage = junkImagePatterns.some(pattern => pattern.test(src!));

          if (!isJunkImage && !seenImages.has(src)) {
             seenImages.add(src);
             contentBlocks.push({ type: 'image', src, alt });
          }
        }
      }
    });

    // ✅ CHANGED: Check if we managed to find any text. If not, use your fallback.
    const hasText = contentBlocks.some(block => block.type === 'text');
    
    if (!hasText) {
      const toiBody = $('div[data-articlebody="1"]');
      
      if (toiBody.length > 0) {
        toiBody.find('br, span.br').replaceWith('\n\n');
        const rawTextBlocks = toiBody.text().split('\n\n');
        
        rawTextBlocks.forEach(block => {
          const text = block.trim();
          if (text && !boilerplatePatterns.some(pattern => pattern.test(text))) {
            // Push fallback text to the end of the blocks
            contentBlocks.push({ type: 'text', content: text });
          }
        });
      }
    }

    return NextResponse.json({
      success: true,
      data: { title, content: contentBlocks }
    });

  } catch (error) {
    console.error('Scraping Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    
    return NextResponse.json(
      { success: false, error: errorMessage }, 
      { status: 500 }
    );
  }
}