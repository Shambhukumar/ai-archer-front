 {/* Right: Contextual Sources (Unchanged statically, just wrapped) */}
        <aside className="w-full md:w-80 flex flex-col gap-6 shrink-0 h-auto md:h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar pb-8">
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-xl text-on-surface">
              Contextual Sources
            </h3>
            <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              Curated for this Chat
            </p>
          </div>

          <div className="space-y-4">
            {sourceCards.map((card) => (
              <div
                key={card.title}
                className="bg-surface-container-high rounded-xl p-4 group cursor-pointer transition-all hover:bg-surface-bright"
              >
                <div className="aspect-video rounded-xl overflow-hidden mb-4 bg-surface-container-lowest relative">
                  {/* Using a placeholder since googleusercontent images might break without authentication */}
                  <div className="absolute inset-0 bg-slate-800 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-all">
                      <span className="material-symbols-outlined text-4xl text-slate-600">image</span>
                  </div>
                </div>
                <p className={`font-label text-[10px] ${card.categoryColor} uppercase tracking-widest mb-2`}>
                  {card.category} • {card.time}
                </p>
                <h4 className={`font-headline text-md leading-snug text-on-surface group-hover:${card.categoryColor} transition-colors mb-2`}>
                  {card.title}
                </h4>
                <p className="font-body text-xs text-on-surface-variant line-clamp-2">
                  {card.snippet}
                </p>
              </div>
            ))}
          </div>

          {/* Archer AI Identity Block */}
          <div className="mt-auto p-6 bg-[#191f2e]/60 backdrop-blur-xl rounded-xl border border-outline-variant/15 flex flex-col space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-surface-bright flex items-center justify-center text-primary border border-primary/20">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  smart_toy
                </span>
              </div>
              <div>
                <h4 className="font-headline text-lg leading-tight">
                  Archer AI
                </h4>
                <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
                  Your Digital Curator
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="w-full py-3 bg-blue-500/10 text-blue-400 rounded-full font-label text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 border border-blue-500/20">
                <span className="material-symbols-outlined text-sm">
                  auto_awesome
                </span>{" "}
                Current Intelligence Mode
              </button>
              {/* CLEAR MEMORY BUTTON CONNECTED HERE */}
              <button 
                onClick={clearChat}
                className="w-full py-3 hover:bg-white/5 transition-all text-slate-500 hover:text-red-400 rounded-full font-label text-[10px] uppercase tracking-widest cursor-pointer"
              >
                Clear Memory
              </button>
            </div>
          </div>
        </aside>