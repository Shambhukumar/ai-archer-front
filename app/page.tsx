"use client";

import { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { outlets, outletLabels, outletColors, cleanHeadline, type Outlet } from "@/lib/types";
import type { Article } from "@/lib/types";
import Image from "next/image";
import axios from "axios";
import AISidebar from "@/components/AISidebar";
import Footer from "@/components/Footer";

// --- 1. DYNAMIC IMPORTS (The Fix) ---
// This tells Vercel: "Don't pre-render these, they depend on the URL"
const Header = dynamic(() => import("@/components/Header"), { ssr: false });

// --- 2. HELPER COMPONENTS ---

function HeroCard({ article, outlet }: { article: Article; outlet: Outlet }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  const headline = cleanHeadline(article.h);
  return (
    <a href={article.l} target="_blank" rel="noopener noreferrer"
      className="md:col-span-8 bg-surface-container-high rounded-xl overflow-hidden shadow-2xl group cursor-pointer transition-all block">
      <div className="relative h-[400px]">
        <Image src={article.i!} alt={headline} fill className="object-cover transition-transform duration-700 group-hover:scale-105" unoptimized />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest via-surface-container-highest/20 to-transparent" />
        <div className="absolute bottom-0 p-8">
          <span className={`${color} font-label text-xs tracking-widest uppercase mb-3 block`}>{label}</span>
          <h1 className="font-headline text-4xl md:text-5xl text-on-surface leading-tight mb-4">{headline}</h1>
          {article?.d && <p className="text-on-surface-variant max-w-2xl text-lg line-clamp-2">{article.d}</p>}
        </div>
      </div>
    </a>
  );
}

function ImageCard({ article, outlet }: { article: Article; outlet: Outlet }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  const headline = cleanHeadline(article.h);
  return (
    <a href={article.l} target="_blank" rel="noopener noreferrer"
      className="md:col-span-4 bg-surface-container-high p-6 rounded-xl shadow-lg hover:bg-surface-bright transition-all group block">
      <div className="relative w-full h-48 rounded-lg mb-6 overflow-hidden">
        <Image src={article.i!} alt={headline} fill className="object-cover transition-all duration-500" unoptimized />
      </div>
      <span className={`${color} font-label text-xs uppercase tracking-widest mb-2 block`}>{label}</span>
      <h3 className="font-headline text-2xl text-on-surface mb-3 line-clamp-3">{headline}</h3>
      {article.d && <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3">{article.d}</p>}
    </a>
  );
}

function QuoteCard({ article, outlet }: { article: Article; outlet: Outlet }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  const headline = cleanHeadline(article.h);
  return (
    <a href={article.l} target="_blank" rel="noopener noreferrer"
      className="md:col-span-4 bg-surface-container-low p-6 rounded-xl flex flex-col justify-between border border-outline-variant/5 hover:bg-surface-container transition-all block">
      <div>
        <span className={`${color} font-label text-xs uppercase tracking-widest mb-2 block`}>{label}</span>
        <h3 className="font-headline text-xl text-on-surface mb-4 italic line-clamp-5">&ldquo;{headline}&rdquo;</h3>
        {article.d && <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3">{article.d}</p>}
      </div>
    </a>
  );
}

function AnalysisCard({ article, outlet }: { article: Article; outlet: Outlet }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  const headline = cleanHeadline(article.h);
  return (
    <a href={article.l} target="_blank" rel="noopener noreferrer"
      className="md:col-span-4 bg-surface-container-high p-6 rounded-xl shadow-lg group block hover:bg-surface-bright transition-all">
      <span className={`${color} font-label text-xs uppercase tracking-widest mb-2 block`}>{label}</span>
      <h3 className="font-headline text-2xl text-on-surface mb-3 line-clamp-3">{headline}</h3>
      {article.d && <p className="text-on-surface-variant text-sm leading-relaxed mb-4 line-clamp-2">{article.d}</p>}
      <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden mt-auto">
        <div className="h-full bg-primary w-2/3" />
      </div>
      <span className="text-[10px] text-outline mt-2 block">In Depth</span>
    </a>
  );
}

function HeadlinePanel({ articles, outlet }: { articles: Article[]; outlet: Outlet }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  return (
    <aside className="md:col-span-4 flex flex-col gap-6">
      <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 max-h-[400px] overflow-y-auto">
        <h3 className="font-headline text-xl text-on-surface mb-6 flex items-center gap-2">
          <span className={`w-1 h-5 rounded-full ${color.replace("text-", "bg-")}`} />
          {label} Watch
        </h3>
        <div className="space-y-5">
          {articles.slice(0, 20).map((article, i) => (
            <a key={i} href={article.l} target="_blank" rel="noopener noreferrer"
              className={`group cursor-pointer block ${i > 0 ? "pt-4 border-t border-outline-variant/10" : ""}`}>
              {article.d && <span className="text-[10px] text-outline uppercase tracking-tighter mb-1 block">Analysis</span>}
              <h4 className={`font-body font-medium text-on-surface group-hover:${color} transition-colors leading-snug text-sm`}>
                {cleanHeadline(article.h)}
              </h4>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}

// --- 3. THE NEWS FEED LOGIC ---
// We use a regular component here because the Page export below 
// will wrap it in Suspense.
import { useSearchParams } from "next/navigation";

function NewsFeed() {
  const [activeOutlet, setActiveOutlet] = useState<Outlet>("NYT");
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "general";
  const [pageData, setPageData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/api/news/all');
        setPageData(response.data);
      } catch (error) {
        console.error('Error fetching news data:', error);
      } finally {
        setIsLoading(false); 
      }
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
         <p className="text-xl italic animate-pulse text-slate-500 font-serif">The Archer is gathering news...</p>
      </div>
    );
  }

  const data = pageData && pageData[activeCategory] ? pageData[activeCategory][activeOutlet] : null;
  const descImg = data?.descImg || [];
  const descNoImg = data?.descNoImg || [];
  const noDesc = data?.noDesc || [];
  const imgData = data?.img || [];

  const featured = descImg.length > 1 ? descImg[1] : (imgData.length > 1 ? imgData[1] : null);
  const row2Cards = [...descImg, ...imgData];
  const analysisCard = descImg.length > 3 ? descImg[3] : null;
  const quoteCard = descNoImg.length > 0 ? descNoImg[0] : null;
  const snippets = [...descNoImg, ...noDesc].filter(a => a.h);
  const hasContent = featured || descImg.length > 0 || descNoImg.length > 0 || noDesc.length > 0;

  return (
    <main className="pt-24 pb-12 px-8 max-w-[1400px] mx-auto">
      <section className="mb-12">
        <h2 className="font-headline text-3xl mb-6 text-on-surface italic">Today&apos;s Curated Channels</h2>
        <div className="flex flex-wrap gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {outlets.map((outlet) => {
            const d = pageData && pageData[activeCategory] ? pageData[activeCategory][outlet] : null;
            const hasData = d && (d.descImg?.length > 0 || d.descNoImg?.length > 0 || d.noDesc?.length > 0);
            return (
              <button key={outlet} onClick={() => setActiveOutlet(outlet)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                  activeOutlet === outlet
                    ? `bg-surface-container-high border-outline-variant/30 ${outletColors[outlet]}`
                    : `bg-surface-container-low border-outline-variant/15 text-on-surface-variant hover:text-secondary ${!hasData ? "opacity-40 cursor-default" : ""}`
                }`}>
                {outletLabels[outlet]}
                {!hasData && <span className="ml-1 text-[10px] opacity-50">(soon)</span>}
              </button>
            );
          })}
        </div>
      </section>

      {!hasContent ? (
        <div className="flex items-center justify-center h-64 text-on-surface-variant text-center opacity-50">
          <p className="font-headline text-2xl italic">Feed not yet available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {featured && <HeroCard article={featured} outlet={activeOutlet} />}
          {snippets.length > 0 && <HeadlinePanel articles={snippets} outlet={activeOutlet} />}
          {row2Cards.map((article, i) => <ImageCard key={i} article={article} outlet={activeOutlet} />)}
          {quoteCard && <QuoteCard article={quoteCard} outlet={activeOutlet} />}
          {analysisCard && <AnalysisCard article={analysisCard} outlet={activeOutlet} />}
        </div>
      )}
    </main>
  );
}

// --- 4. THE MAIN PAGE EXPORT ---
export default function HomePage() {
  return (
    <div className="bg-background min-h-screen text-on-surface">
      {/* Wrapping the Header and NewsFeed in Suspense solves the 
         Vercel Prerender error for good.
      */}
      <Suspense fallback={<div className="h-20 bg-slate-950" />}>
        <Header />
      </Suspense>

      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen">
          <p className="animate-pulse italic opacity-50 font-serif text-xl">Archer Loading...</p>
        </div>
      }>
        <NewsFeed />
      </Suspense>

      <AISidebar />
      <Footer />
    </div>
  );
}