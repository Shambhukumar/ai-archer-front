interface SideSnippetsProps {
  snippets: {
    category: string;
    categoryStyle?: string;
    title: string;
    subtitle: string;
  }[];
  trending: {
    number: string;
    title: string;
  }[];
}

export default function SideSnippets({ snippets, trending }: SideSnippetsProps) {
  return (
    <div className="md:col-span-4 flex flex-col gap-6">
      {snippets.map((snippet, i) => (
        <div key={i} className="border-b border-stone-200 pb-6 group cursor-pointer">
          <span
            className={`font-label text-[10px] uppercase font-black tracking-widest mb-2 block ${
              snippet.categoryStyle ?? "text-secondary"
            }`}
          >
            {snippet.category}
          </span>
          <h3 className="font-headline text-xl font-bold leading-snug group-hover:text-secondary transition-colors">
            {snippet.title}
          </h3>
          <p className="text-xs font-body text-stone-600 mt-2 italic">
            {snippet.subtitle}
          </p>
        </div>
      ))}

      {/* Trending */}
      <div className="bg-surface-container-low p-4">
        <h4 className="font-label text-xs font-black uppercase tracking-widest mb-4 border-b border-stone-300 pb-2">
          Trending Discussions
        </h4>
        <ul className="space-y-4">
          {trending.map((item) => (
            <li key={item.number} className="flex gap-3">
              <span className="text-2xl font-serif italic text-stone-300">
                {item.number}
              </span>
              <p className="text-xs font-bold font-body leading-tight">
                {item.title}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
