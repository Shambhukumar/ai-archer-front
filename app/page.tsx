"use client";

import { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { outlets, outletLabels, outletColors, cleanHeadline, type Outlet } from "@/lib/types";
import type { Article } from "@/lib/types";
import Image from "next/image";
import axios from "axios";
import AISidebar from "@/components/AISidebar";
import Footer from "@/components/Footer";
import { useSearchParams } from "next/navigation";

// --- 1. DYNAMIC IMPORTS ---
const Header = dynamic(() => import("@/components/Header"), { ssr: false });

// --- 2. FULL SCREEN MODAL COMPONENT ---

export type ContentBlock = 
  | { type: 'text'; content: string }
  | { type: 'image'; src: string; alt: string };

function ArticleModal({ article, onClose }: { article: any; onClose: () => void }) {
  const [scrapedData, setScrapedData] = useState<{ title?: string, content: ContentBlock[] } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    
    const fetchFullArticle = async () => {
      try {
        const res = await fetch(`/api/scrape?url=${encodeURIComponent(article.l)}`);
        const data = await res.json();
        if (data.success && data.data) {
          setScrapedData(data.data);
        }
      } catch (err) {
        console.error("Failed to load full article text", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFullArticle();

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [article.l]);

  return (
    <div className="fixed inset-0 z-[100] bg-background overflow-y-auto animate-in fade-in duration-300 custom-scrollbar">
      <div className="fixed top-6 right-6 z-[110] flex items-center gap-3">
        <a 
          href={article.l} 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden sm:flex px-5 py-2.5 bg-surface-container-highest/80 hover:bg-surface-container-high text-on-surface rounded-full text-sm font-medium transition-all backdrop-blur-md shadow-lg border border-outline-variant/20 items-center gap-2"
        >
          <span>Original Site</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        </a>
        <button 
          onClick={onClose}
          className="p-3 bg-surface-container-highest/80 hover:bg-surface-container-high text-on-surface rounded-full shadow-lg backdrop-blur-md border border-outline-variant/20 transition-all"
          aria-label="Close article"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-[50vh] space-y-6">
            <div className="flex space-x-2">
              <div className="w-4 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-4 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-4 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <p className="text-on-surface-variant font-serif italic text-lg animate-pulse">Extracting article content...</p>
          </div>
        ) : scrapedData ? (
          <div className="space-y-12 animate-in slide-in-from-bottom-8 duration-500">
            <h1 className="font-headline text-4xl md:text-6xl text-on-surface leading-tight">
              {scrapedData.title || cleanHeadline(article.h)}
            </h1>
            {scrapedData.content && scrapedData.content.length > 0 ? (
              <div className="space-y-6 text-on-surface text-lg md:text-xl font-body leading-relaxed max-w-3xl">
                {scrapedData.content.map((block, idx) => {
                  if (block.type === 'text') {
                    return <p key={idx}>{block.content}</p>;
                  } 
                  if (block.type === 'image') {
                    return (
                      <figure key={idx} className="relative w-full rounded-2xl overflow-hidden bg-surface-container my-10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={block.src} 
                          alt={block.alt || "Article content"} 
                          className="w-full max-h-[70vh] object-contain bg-surface-container-low"
                        />
                        {block.alt && (
                          <figcaption className="text-sm text-on-surface-variant p-3 bg-surface-container-lowest border-t border-outline-variant/10">
                            {block.alt}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }
                  return null;
                })}
              </div>
            ) : (
              <div className="p-6 border border-outline-variant/30 rounded-xl bg-surface-container-low text-center">
                <p className="text-on-surface-variant mb-4">We couldn't extract the text for this article. It might be protected by a paywall or anti-bot measures.</p>
              </div>
            )}
            <div className="pt-12 mt-12 border-t border-outline-variant/20 flex flex-col items-center justify-center text-center">
              <p className="text-on-surface-variant mb-6 italic">Continue reading and view all media on the original publisher's website.</p>
              <a 
                href={article.l} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full font-medium bg-primary text-on-primary hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3 text-lg"
              >
                Read Full Article Here
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              </a>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[50vh] gap-6">
            <p className="text-xl text-error">Failed to load the article data.</p>
            <a 
              href={article.l} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-medium bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors flex items-center gap-2"
            >
              Open Original Site
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

// --- 3. HELPER COMPONENTS ---

function HeroCard({ article, outlet, onClick }: { article: Article; outlet: Outlet; onClick: () => void }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  const headline = cleanHeadline(article.h);
  return (
    <div onClick={onClick} role="button" tabIndex={0}
      className="md:col-span-8 bg-surface-container-high rounded-xl overflow-hidden shadow-2xl group cursor-pointer transition-all duration-300 block">
      <div className="relative h-[400px]">
        <Image src={article.i!} alt={headline} fill className="object-cover transition-transform duration-700 group-hover:scale-105" unoptimized />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest via-surface-container-highest/20 to-transparent transition-colors duration-300" />
        <div className="absolute bottom-0 p-8">
          <span className={`${color} font-label text-xs tracking-widest uppercase mb-3 block`}>{label}</span>
          <h1 className="font-headline text-4xl md:text-5xl text-on-surface leading-tight mb-4 transition-colors duration-300">{headline}</h1>
          {article?.d && <p className="text-on-surface-variant max-w-2xl text-lg line-clamp-2 transition-colors duration-300">{article.d}</p>}
        </div>
      </div>
    </div>
  );
}

function ImageCard({ article, outlet, onClick }: { article: Article; outlet: Outlet; onClick: () => void }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  const headline = cleanHeadline(article.h);
  return (
    <div onClick={onClick} role="button" tabIndex={0}
      className="md:col-span-4 bg-surface-container-high p-6 rounded-xl shadow-lg hover:bg-surface-bright transition-all duration-300 group cursor-pointer block">
      <div className="relative w-full h-48 rounded-lg mb-6 overflow-hidden">
        <Image src={article.i!} alt={headline} fill className="object-cover transition-all duration-500" unoptimized />
      </div>
      <span className={`${color} font-label text-xs uppercase tracking-widest mb-2 block`}>{label}</span>
      <h3 className="font-headline text-2xl text-on-surface mb-3 line-clamp-3 transition-colors duration-300">{headline}</h3>
      {article.d && <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3 transition-colors duration-300">{article.d}</p>}
    </div>
  );
}

function QuoteCard({ article, outlet, onClick }: { article: Article; outlet: Outlet; onClick: () => void }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  const headline = cleanHeadline(article.h);
  return (
    <div onClick={onClick} role="button" tabIndex={0}
      className="md:col-span-4 bg-surface-container-low p-6 rounded-xl flex flex-col justify-between border border-outline-variant/5 hover:bg-surface-container transition-all duration-300 cursor-pointer block">
      <div>
        <span className={`${color} font-label text-xs uppercase tracking-widest mb-2 block`}>{label}</span>
        <h3 className="font-headline text-xl text-on-surface mb-4 italic line-clamp-5 transition-colors duration-300">&ldquo;{headline}&rdquo;</h3>
        {article.d && <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3 transition-colors duration-300">{article.d}</p>}
      </div>
    </div>
  );
}

function AnalysisCard({ article, outlet, onClick }: { article: Article; outlet: Outlet; onClick: () => void }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  const headline = cleanHeadline(article.h);
  return (
    <div onClick={onClick} role="button" tabIndex={0}
      className="md:col-span-4 bg-surface-container-high p-6 rounded-xl shadow-lg group cursor-pointer block hover:bg-surface-bright transition-all duration-300">
      <span className={`${color} font-label text-xs uppercase tracking-widest mb-2 block`}>{label}</span>
      <h3 className="font-headline text-2xl text-on-surface mb-3 line-clamp-3 transition-colors duration-300">{headline}</h3>
      {article.d && <p className="text-on-surface-variant text-sm leading-relaxed mb-4 line-clamp-2 transition-colors duration-300">{article.d}</p>}
      <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden mt-auto transition-colors duration-300">
        <div className="h-full bg-primary w-2/3 transition-colors duration-300" />
      </div>
      <span className="text-[10px] text-outline mt-2 block transition-colors duration-300">In Depth</span>
    </div>
  );
}

function HeadlinePanel({ articles, outlet, onArticleClick }: { articles: Article[]; outlet: Outlet; onArticleClick: (a: Article) => void }) {
  const color = outletColors[outlet];
  const label = outletLabels[outlet];
  return (
    <aside className="md:col-span-4 flex flex-col gap-6">
      <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 max-h-[400px] overflow-y-auto transition-colors duration-300">
        <h3 className="font-headline text-xl text-on-surface mb-6 flex items-center gap-2 transition-colors duration-300">
          <span className={`w-1 h-5 rounded-full ${color.replace("text-", "bg-")}`} />
          {label} Watch
        </h3>
        <div className="space-y-5">
          {articles.map((article, i) => (
            <div key={i} onClick={() => onArticleClick(article)} role="button" tabIndex={0}
              className={`group cursor-pointer block ${i > 0 ? "pt-4 border-t border-outline-variant/10" : ""}`}>
              {article.d && <span className="text-[10px] text-outline uppercase tracking-tighter mb-1 block transition-colors duration-300">Analysis</span>}
              <h4 className={`font-body font-medium text-on-surface group-hover:${color} transition-colors duration-300 leading-snug text-sm`}>
                {cleanHeadline(article.h)}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

// --- 4. NEW: OUTLET SECTION LOGIC WITH PAGINATION ---

function OutletSection({ outlet, data, onArticleClick }: { outlet: Outlet; data: any; onArticleClick: (a: Article) => void }) {
  const INITIAL_LIMIT = 3;
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_LIMIT);

  if (!data) return null;

  const descImg = data?.descImg || [];
  const descNoImg = data?.descNoImg || [];
  const noDesc = data?.noDesc || [];
  const imgData = data?.img || [];

  const featured = descImg.length > 1 ? descImg[1] : (imgData.length > 1 ? imgData[1] : null);
  const row2Cards = [...descImg, ...imgData];
  const analysisCard = descImg.length > 3 ? descImg[3] : null;
  const quoteCard = descNoImg.length > 0 ? descNoImg : [];
  const snippets = [...descNoImg, ...noDesc].filter(a => a.h);
  
  const hasContent = featured || row2Cards.length > 0 || quoteCard.length > 0 || noDesc.length > 0;
  if (!hasContent) return null;

  const displayedUrls = new Set<string>();
  if (featured) displayedUrls.add(featured.l);

  const allExtraCards: { type: string, article: any }[] = [];

  row2Cards.forEach(article => {
    if (!displayedUrls.has(article.l)) {
      allExtraCards.push({ type: 'image', article });
      displayedUrls.add(article.l);
    }
  });

  quoteCard.forEach((article: any) => {
    if (!displayedUrls.has(article.l)) {
      allExtraCards.push({ type: 'quote', article });
      displayedUrls.add(article.l);
    }
  });

  if (analysisCard && !displayedUrls.has(analysisCard.l)) {
    allExtraCards.push({ type: 'analysis', article: analysisCard });
  }

  const visibleExtraCards = allExtraCards.slice(0, visibleLimit);
  const hasMoreContent = visibleLimit < allExtraCards.length;
  const canCollapse = visibleLimit > INITIAL_LIMIT;

  const handleViewMore = () => setVisibleLimit(prev => prev + 6);
  
  const handleCollapse = () => {
    setVisibleLimit(INITIAL_LIMIT);
    const element = document.getElementById(outlet);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id={outlet} className="mb-24 scroll-mt-32">
      {/* Title only at the top */}
      <div className="flex items-center justify-between mb-8 border-b border-outline-variant/20 pb-4">
        <h2 className={`font-headline text-4xl flex items-center gap-3 ${outletColors[outlet]}`}>
          {outletLabels[outlet]}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
        {featured && <HeroCard article={featured} outlet={outlet} onClick={() => onArticleClick(featured)} />}
        
        {snippets.length > 0 && <HeadlinePanel articles={snippets} outlet={outlet} onArticleClick={onArticleClick} />}
        
        {visibleExtraCards.map((item, i) => {
          if (item.type === 'image') return <ImageCard key={`img-${i}`} article={item.article} outlet={outlet} onClick={() => onArticleClick(item.article)} />
          if (item.type === 'quote') return <QuoteCard key={`quote-${i}`} article={item.article} outlet={outlet} onClick={() => onArticleClick(item.article)} />
          if (item.type === 'analysis') return <AnalysisCard key={`analysis-${i}`} article={item.article} outlet={outlet} onClick={() => onArticleClick(item.article)} />
          return null;
        })}
      </div>

      {/* ✅ CHANGED: Buttons moved to the bottom of the section */}
      {(hasMoreContent || canCollapse) && (
        <div className="flex items-center justify-center gap-4 pt-6 border-t border-outline-variant/10">
          {canCollapse && (
            <button 
              onClick={handleCollapse}
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-surface-container hover:bg-surface-container-high transition-all text-on-surface border border-outline-variant/10 shadow-sm flex items-center gap-2"
            >
              Collapse
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-180">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          )}

          {hasMoreContent && (
            <button 
              onClick={handleViewMore}
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-surface-container-high hover:bg-surface-bright transition-all text-on-surface border border-outline-variant/10 shadow-sm flex items-center gap-2"
            >
              View More
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          )}
        </div>
      )}
    </section>
  );
}

// --- 5. THE NEWS FEED LOGIC ---

function NewsFeed() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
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
         <p className="text-xl italic animate-pulse text-on-surface-variant font-serif transition-colors duration-300">The Archer is gathering news...</p>
      </div>
    );
  }

  // Helper to scroll to section
  const scrollToSection = (outletId: string) => {
    const element = document.getElementById(outletId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <main className="pt-24 pb-12 px-8 max-w-[1400px] mx-auto relative">
        <section className="mb-16 top-20 z-40 bg-background/95 backdrop-blur-md py-4 -mx-8 px-8 border-b border-outline-variant/10">
          <h2 className="font-headline text-xl mb-4 text-on-surface italic transition-colors duration-300">Jump to Channel</h2>
          <div className="flex flex-wrap gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {outlets.map((outlet) => {
              const d = pageData && pageData[activeCategory] ? pageData[activeCategory][outlet] : null;
              const hasData = d && (d.descImg?.length > 0 || d.descNoImg?.length > 0 || d.noDesc?.length > 0);
              return (
                <button 
                  key={outlet} 
                  onClick={() => scrollToSection(outlet)}
                  disabled={!hasData}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                    hasData 
                      ? "bg-surface-container-low border-outline-variant/20 hover:bg-surface-container hover:border-outline-variant text-on-surface cursor-pointer" 
                      : "bg-transparent border-outline-variant/10 text-on-surface-variant/40 cursor-not-allowed"
                  }`}
                >
                  {outletLabels[outlet]}
                  {!hasData && <span className="ml-1 text-[10px] opacity-50">(soon)</span>}
                </button>
              );
            })}
          </div>
        </section>

        {/* Iterate over all outlets and render sections instead of just one */}
        <div className="space-y-12">
          {outlets.map((outlet) => {
            const data = pageData && pageData[activeCategory] ? pageData[activeCategory][outlet] : null;
            return (
              <OutletSection 
                key={outlet} 
                outlet={outlet} 
                data={data} 
                onArticleClick={setSelectedArticle} 
              />
            );
          })}
        </div>
      </main>

      {selectedArticle && (
        <ArticleModal 
          article={selectedArticle} 
          onClose={() => setSelectedArticle(null)} 
        />
      )}
    </>
  );
}

// --- 6. THE MAIN PAGE EXPORT ---
export default function HomePage() {
  return (
    <div className="bg-background min-h-screen text-on-surface transition-colors duration-300 relative">
      <Suspense fallback={<div className="h-20 bg-surface transition-colors duration-300" />}>
        <Header />
      </Suspense>

      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen">
          <p className="animate-pulse italic text-on-surface-variant font-serif text-xl transition-colors duration-300">Archer Loading...</p>
        </div>
      }>
        <NewsFeed />
      </Suspense>

      <AISidebar />
      <Footer />
    </div>
  );
}