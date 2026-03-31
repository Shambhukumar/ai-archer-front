"use client";

import { useState } from "react";
import TopNavBar from "@/components/TopNavBar";
import SideNavBar from "@/components/SideNavBar";
import AIInsightsPanel from "@/components/AIInsightsPanel";
import MobileNavBar from "@/components/MobileNavBar";
import LeadStory from "@/components/LeadStory";
import SideSnippets from "@/components/SideSnippets";
import SecondaryArticleCard from "@/components/SecondaryArticleCard";
import {
  LEAD_STORY,
  SIDE_SNIPPETS,
  TRENDING,
  SECONDARY_ARTICLES,
} from "@/lib/data";

export default function FrontPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const mainMarginClass = sidebarCollapsed ? "md:ml-16" : "md:ml-64";

  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-secondary-fixed">
      <TopNavBar onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)} />

      <div className="flex pt-16 min-h-screen">
        <SideNavBar collapsed={sidebarCollapsed} />

        {/* Main Content */}
        <main
          className={`flex-1 lg:mr-80 p-6 transition-all duration-300 ${mainMarginClass}`}
        >
          <div className="max-w-6xl mx-auto">
            {/* Dashboard Header */}
            <div className="flex justify-between items-baseline border-b-4 border-black pb-2 mb-8">
              <h1 className="font-headline text-5xl font-extrabold tracking-tighter">
                The Front Page
              </h1>
              <span className="font-label text-xs uppercase tracking-widest font-bold hidden sm:block">
                Updated: Oct 24, 2023 · 08:42 AM
              </span>
            </div>

            {/* Bento / Multi-column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Lead Story */}
              <LeadStory {...LEAD_STORY} />

              {/* Side Snippets */}
              <SideSnippets snippets={SIDE_SNIPPETS} trending={TRENDING} />

              {/* Horizontal Divider */}
              <div className="md:col-span-12 border-t border-stone-200 mt-4 pt-8" />

              {/* Secondary Article Grid */}
              {SECONDARY_ARTICLES.map((article, i) => (
                <SecondaryArticleCard key={i} {...article} />
              ))}
            </div>
          </div>
        </main>

        <AIInsightsPanel />
      </div>

      <MobileNavBar />
    </div>
  );
}
