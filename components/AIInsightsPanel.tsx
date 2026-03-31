"use client";

const KEY_TAKEAWAYS = [
  "Governance is shifting towards silicon-speed decision making.",
  "Lunar mining is transitioning from sci-fi to viable logistics.",
  "Editorial depth is becoming a differentiating luxury asset.",
];

export default function AIInsightsPanel() {
  return (
    <aside className="fixed right-0 top-0 h-full w-80 z-50 pt-16 hidden lg:flex flex-col bg-white/90 backdrop-blur-md border-l border-blue-100 shadow-2xl shadow-black/5">
      {/* Header */}
      <div className="p-6 border-b border-blue-50">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="material-symbols-filled text-blue-700"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            auto_awesome
          </span>
          <span className="text-sm font-sans font-bold text-blue-700">
            AI Insights
          </span>
        </div>
        <p className="text-xs font-serif italic text-stone-500">
          Contextual Analysis Engine
        </p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto thin-scrollbar p-6 space-y-8">
        {/* Live Summary */}
        <section>
          <h3 className="text-[10px] font-label font-black uppercase tracking-widest text-blue-800 mb-4">
            Live Summary
          </h3>
          <div className="bg-blue-50/50 p-4 border-l-2 border-blue-600">
            <p className="text-sm leading-relaxed font-body text-stone-800">
              The current news cycle is dominated by the{" "}
              <span className="font-bold">transparency gap</span> in algorithmic
              governance. Primary themes include market volatility in long-term
              bonds and the emergence of lunar mining logistics.
            </p>
          </div>
        </section>

        {/* Key Takeaways */}
        <section>
          <h3 className="text-[10px] font-label font-black uppercase tracking-widest text-stone-500 mb-4">
            Key Takeaways
          </h3>
          <ul className="space-y-4">
            {KEY_TAKEAWAYS.map((takeaway, i) => (
              <li key={i} className="flex gap-3">
                <span className="material-symbols-outlined text-blue-600 text-sm shrink-0">
                  check_circle
                </span>
                <p className="text-xs font-body text-stone-700">{takeaway}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Generate Button */}
        <button className="w-full bg-secondary text-white py-3 font-label text-xs uppercase tracking-widest font-bold hover:bg-secondary-container transition-all flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">psychology</span>
          Generate Deep Summary
        </button>
      </div>

      {/* Footer */}
      <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-between">
        <button className="flex items-center gap-2 text-stone-500 hover:text-blue-700 transition-colors">
          <span className="material-symbols-outlined text-lg">content_copy</span>
          <span className="text-[10px] font-label uppercase font-bold tracking-widest">
            Export
          </span>
        </button>
        <button className="flex items-center gap-2 text-stone-500 hover:text-blue-700 transition-colors">
          <span className="material-symbols-outlined text-lg">maps_ugc</span>
          <span className="text-[10px] font-label uppercase font-bold tracking-widest">
            Feedback
          </span>
        </button>
      </div>
    </aside>
  );
}
